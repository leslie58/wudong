import 'reflect-metadata';
import express from 'express';
import cors from 'cors';
import { createConnection, getRepository } from 'typeorm';
import { config } from 'dotenv';
import { join } from 'path';
import * as bcrypt from 'bcryptjs';
import { AdminAccount } from './entity/admin-account.entity';
import { Role } from './entity/role.entity';
import { MessageTemplate } from './entity/message-template.entity';

// 加载环境变量
config({ path: join(__dirname, '..', '.env') });

// 导入路由
import { authRouter } from './routes/auth.routes';
import { adminUserRouter } from './routes/admin-user.routes';
import { adminMerchantRouter } from './routes/admin-merchant.routes';
import { adminDashboardRouter } from './routes/admin-dashboard.routes';
import { adminOperationRouter } from './routes/admin-operation.routes';
import { adminMessageRouter } from './routes/admin-message.routes';
import { adminFinanceRouter } from './routes/admin-finance.routes';
import { adminOrderRouter } from './routes/admin-order.routes';
import { adminSystemRouter } from './routes/admin-system.routes';
import { adminLogRouter } from './routes/admin-log.routes';
import { merchantRouter } from './routes/merchant.routes';

import { authMiddleware } from './middleware/auth.middleware';
import { operationLogMiddleware } from './middleware/operation-log.middleware';

async function bootstrap() {
  const app = express();

  // 中间件
  app.use(cors({ origin: '*', credentials: true }));
  app.use(express.json({ limit: '20mb' }));
  app.use(express.urlencoded({ extended: true }));

  // 数据库连接
  try {
    await createConnection({
      type: 'mysql',
      host: process.env.DB_HOST || '127.0.0.1',
      port: parseInt(process.env.DB_PORT || '3306'),
      username: process.env.DB_USERNAME || 'root',
      password: process.env.DB_PASSWORD || 'root123',
      database: process.env.DB_DATABASE || 'wudong_platform',
      synchronize: true,
      logging: false,
      entities: [join(__dirname, 'entity/*.entity.{ts,js}')],
      charset: 'utf8mb4',
      timezone: '+08:00',
    });
    console.log('✅ 数据库连接成功');

    // 自动初始化种子数据
    await autoSeed();

  } catch (err) {
    console.error('❌ 数据库连接失败:', err);
    console.log('请确保MySQL已启动，并创建了 wudong_platform 数据库');
    console.log('使用 docker-compose up -d 可一键启动MySQL+Redis');
  }

  // 认证中间件（所有/admin和/merchant路径需要登录）
  app.use('/api/admin', authMiddleware);
  app.use('/api/merchant', authMiddleware);
  app.use('/api/admin', operationLogMiddleware);

  // 路由
  app.use('/api', authRouter);
  app.use('/api', adminUserRouter);
  app.use('/api', adminMerchantRouter);
  app.use('/api', adminDashboardRouter);
  app.use('/api', adminOperationRouter);
  app.use('/api', adminMessageRouter);
  app.use('/api', adminFinanceRouter);
  app.use('/api', adminOrderRouter);
  app.use('/api', adminSystemRouter);
  app.use('/api', adminLogRouter);
  app.use('/api', merchantRouter);

  // 健康检查
  app.get('/api/health', (_req, res) => {
    res.json({ code: 0, data: { status: 'ok', time: new Date().toISOString() }, message: 'ok' });
  });

  const PORT = parseInt(process.env.SERVER_PORT || '7001');
  app.listen(PORT, () => {
    console.log(`\n🚀 乌东文旅后端服务已启动: http://localhost:${PORT}`);
    console.log(`📖 API文档: http://localhost:${PORT}/api/health`);
    console.log(`\n默认管理员: admin / admin123`);
  });
}

/** 自动初始化种子数据（仅首次运行） */
async function autoSeed() {
  try {
    const roleRepo = getRepository(Role);
    const existingRole = await roleRepo.findOne({ where: { code: 'super_admin' } });

    let roleId: number;
    const allPermissions = [
      'user:read', 'user:write', 'merchant:read', 'merchant:write',
      'settlement:read', 'settlement:approve', 'dashboard:read',
      'ops:read', 'ops:write', 'message:read', 'message:write',
      'finance:read', 'finance:write', 'order:read', 'order:write',
      'system:read', 'system:write', 'log:read',
    ];

    if (!existingRole) {
      const role = roleRepo.create({
        name: '超级管理员', code: 'super_admin', permissions: allPermissions,
        description: '系统超级管理员', is_system: 1, status: 1,
      });
      const saved = await roleRepo.save(role as any);
      roleId = (saved as any).id;
      console.log('✅ 超级管理员角色已创建');
    } else {
      roleId = existingRole.id;
    }

    const adminRepo = getRepository(AdminAccount);
    const existingAdmin = await adminRepo.findOne({ where: { username: 'admin' } });
    if (!existingAdmin) {
      const hash = await bcrypt.hash('admin123', 12);
      const admin = adminRepo.create({
        username: 'admin', password_hash: hash, real_name: '系统管理员',
        phone: '13800000000', email: 'admin@wudong.com',
        role_id: roleId, is_super_admin: 1, status: 1,
      });
      await adminRepo.save(admin as any);
      console.log('✅ 默认管理员已创建: admin / admin123');
    }
  } catch (err) {
    // 种子数据初始化失败不阻止启动
    console.log('⏭️ 种子数据已存在或初始化跳过');
  }
}

bootstrap();
