/**
 * 数据库种子数据
 * 首次启动时自动插入默认管理员账号和角色
 * 运行方式: npx ts-node src/config/seed.ts
 */
import { createConnection } from 'typeorm';
import * as bcrypt from 'bcryptjs';

async function seed() {
  const connection = await createConnection({
    type: 'mysql',
    host: process.env.DB_HOST || '127.0.0.1',
    port: parseInt(process.env.DB_PORT || '3306'),
    username: process.env.DB_USERNAME || 'root',
    password: process.env.DB_PASSWORD || 'root123',
    database: process.env.DB_DATABASE || 'wudong_platform',
    entities: [__dirname + '/../entity/*.entity.ts'],
    synchronize: true,
  });

  // 默认权限列表
  const allPermissions = [
    'user:read', 'user:write',
    'merchant:read', 'merchant:write',
    'settlement:read', 'settlement:approve',
    'dashboard:read',
    'ops:read', 'ops:write',
    'message:read', 'message:write',
    'finance:read', 'finance:write',
    'order:read', 'order:write',
    'system:read', 'system:write',
    'log:read',
  ];

  // 创建超级管理员角色
  const roleRepo = connection.getRepository('Role');
  const existingRole = await roleRepo.findOne({ where: { code: 'super_admin' } });
  let roleId: number;
  if (!existingRole) {
    const role = roleRepo.create({
      name: '超级管理员',
      code: 'super_admin',
      permissions: allPermissions,
      description: '系统超级管理员，拥有全部权限',
      is_system: 1,
      status: 1,
    });
    const saved = await roleRepo.save(role);
    roleId = saved.id;
    console.log('✅ 超级管理员角色已创建');
  } else {
    roleId = existingRole.id;
    console.log('⏭️  超级管理员角色已存在');
  }

  // 创建默认管理员账号
  const adminRepo = connection.getRepository('AdminAccount');
  const existingAdmin = await adminRepo.findOne({ where: { username: 'admin' } });
  if (!existingAdmin) {
    const salt = await bcrypt.genSalt(12);
    const hash = await bcrypt.hash('admin123', salt);
    const admin = adminRepo.create({
      username: 'admin',
      password_hash: hash,
      real_name: '系统管理员',
      phone: '13800000000',
      email: 'admin@wudong.com',
      role_id: roleId,
      is_super_admin: 1,
      status: 1,
    });
    await adminRepo.save(admin);
    console.log('✅ 默认管理员账号已创建');
    console.log('   用户名: admin');
    console.log('   密码: admin123');
    console.log('   手机号: 13800000000 (开发模式验证码: 查看控制台日志)');
  } else {
    console.log('⏭️  默认管理员已存在');
  }

  // 创建默认消息模板
  const templateRepo = connection.getRepository('MessageTemplate');
  const templates = [
    { code: 'order_paid', name: '支付成功通知', channel: 'in_app', content_template: '您的订单 {{order_no}} 已支付成功，金额 ¥{{amount}}。' },
    { code: 'order_shipped', name: '发货通知', channel: 'in_app', content_template: '您的订单 {{order_no}} 已发货，物流公司：{{company}}，运单号：{{tracking_no}}。' },
    { code: 'refund_success', name: '退款成功通知', channel: 'in_app', content_template: '您的订单 {{order_no}} 退款已处理，金额 ¥{{amount}} 已原路退回。' },
    { code: 'merchant_approved', name: '商家入驻通过', channel: 'in_app', content_template: '恭喜！您的店铺 {{shop_name}} 入驻申请已审核通过。' },
  ];

  for (const tpl of templates) {
    const exists = await templateRepo.findOne({ where: { code: tpl.code } });
    if (!exists) {
      await templateRepo.save(templateRepo.create(tpl));
      console.log(`✅ 消息模板 [${tpl.name}] 已创建`);
    }
  }

  await connection.close();
  console.log('\n🎉 种子数据初始化完成！');
}

seed().catch(err => {
  console.error('种子数据初始化失败:', err);
  process.exit(1);
});
