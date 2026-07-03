import { Router } from 'express';
import { getRepository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import * as jwt from 'jsonwebtoken';
import { AdminAccount } from '../entity/admin-account.entity';
import { MerchantAccount } from '../entity/merchant-account.entity';

export const authRouter = Router();
const JWT_SECRET = process.env.JWT_SECRET || 'wudong-platform-jwt-secret-2026';
const smsCodes = new Map<string, { code: string; exp: number; adminId: number }>();

// 管理员登录 - 第一步
authRouter.post('/auth/admin/login', async (req, res) => {
  const { username, password } = req.body;
  const repo = getRepository(AdminAccount);
  const admin = await repo.findOne({ where: { username }, relations: ['role'] });

  if (!admin) return res.json({ code: 40001, data: null, message: '用户名或密码错误' });
  if (admin.status === 0) return res.json({ code: 40002, data: null, message: '账号已被禁用' });

  const valid = await bcrypt.compare(password, admin.password_hash);
  if (!valid) return res.json({ code: 40001, data: null, message: '用户名或密码错误' });

  // 生成6位验证码（开发模式直接返回）
  const code = String(Math.floor(100000 + Math.random() * 900000));
  smsCodes.set(admin.phone, { code, exp: Date.now() + 300000, adminId: admin.id });
  console.log(`[短信验证码] ${admin.phone}: ${code}`);
  const masked = admin.phone.substring(0, 3) + '****' + admin.phone.substring(7);

  return res.json({ code: 0, data: { needSms: true, phone: masked, message: '验证码已发送至绑定手机号' }, message: 'ok' });
});

// 重发短信验证码
authRouter.post('/auth/admin/sms-code', async (req, res) => {
  const { phone } = req.body;
  const repo = getRepository(AdminAccount);
  const admin = await repo.findOne({ where: { phone } });
  if (!admin) return res.json({ code: 40004, data: null, message: '手机号未绑定' });

  const code = String(Math.floor(100000 + Math.random() * 900000));
  smsCodes.set(phone, { code, exp: Date.now() + 300000, adminId: admin.id });
  console.log(`[短信验证码] ${phone}: ${code}`);
  return res.json({ code: 0, data: { message: '验证码已发送' }, message: 'ok' });
});

// 验证短信 - 第二步
authRouter.post('/auth/admin/verify-sms', async (req, res) => {
  const { phone, code } = req.body;
  const cached = smsCodes.get(phone);
  if (!cached || Date.now() > cached.exp) return res.json({ code: 40005, data: null, message: '验证码已过期' });
  if (cached.code !== code) return res.json({ code: 40006, data: null, message: '验证码错误' });
  smsCodes.delete(phone);

  const repo = getRepository(AdminAccount);
  const admin = await repo.findOne({ where: { id: cached.adminId }, relations: ['role'] });
  if (!admin) return res.json({ code: 40004, data: null, message: '管理员不存在' });

  admin.last_login_at = new Date();
  admin.login_fail_count = 0;
  await repo.save(admin);

  const permissions = admin.is_super_admin ? ['*'] : (admin.role?.permissions || []);
  const payload = { id: admin.id, username: admin.username, real_name: admin.real_name, phone: admin.phone, is_super_admin: admin.is_super_admin, role_id: admin.role_id, role_name: admin.role?.name || '', permissions };
  const accessToken = jwt.sign(payload, JWT_SECRET, { expiresIn: '2h' });
  const refreshToken = jwt.sign({ id: admin.id }, JWT_SECRET, { expiresIn: '7d' });

  return res.json({
    code: 0, data: {
      accessToken, refreshToken,
      user: { id: admin.id, username: admin.username, real_name: admin.real_name, phone: masked(admin.phone), is_super_admin: admin.is_super_admin, role_name: admin.role?.name || '', permissions },
    }, message: '登录成功',
  });
});

// 刷新Token
authRouter.post('/auth/admin/refresh', async (req, res) => {
  try {
    const { refreshToken } = req.body;
    const payload: any = jwt.verify(refreshToken, JWT_SECRET);
    const repo = getRepository(AdminAccount);
    const admin = await repo.findOne({ where: { id: payload.id }, relations: ['role'] });
    if (!admin) return res.json({ code: 40101, data: null, message: 'Token无效' });

    const permissions = admin.is_super_admin ? ['*'] : (admin.role?.permissions || []);
    const accessToken = jwt.sign({ id: admin.id, username: admin.username, real_name: admin.real_name, phone: admin.phone, is_super_admin: admin.is_super_admin, role_id: admin.role_id, role_name: admin.role?.name || '', permissions }, JWT_SECRET, { expiresIn: '2h' });
    return res.json({ code: 0, data: { accessToken }, message: 'ok' });
  } catch { return res.json({ code: 40101, data: null, message: 'Token无效' }); }
});

// 退出
authRouter.post('/auth/admin/logout', async (_req, res) => res.json({ code: 0, data: null, message: '已退出' }));

// 当前用户
authRouter.get('/auth/admin/current', async (req, res) => {
  const user = (req as any).user;
  return res.json({ code: 0, data: user, message: 'ok' });
});

// 修改密码
authRouter.put('/auth/admin/password', async (req, res) => {
  const user = (req as any).user;
  const { oldPassword, newPassword } = req.body;
  const repo = getRepository(AdminAccount);
  const admin = await repo.findOne({ where: { id: user.id } });
  if (!admin) return res.json({ code: 40004, data: null, message: '管理员不存在' });

  const valid = await bcrypt.compare(oldPassword, admin.password_hash);
  if (!valid) return res.json({ code: 40001, data: null, message: '原密码错误' });

  admin.password_hash = await bcrypt.hash(newPassword, 12);
  await repo.save(admin);
  return res.json({ code: 0, data: null, message: '密码修改成功' });
});

// 商家登录
authRouter.post('/auth/merchant/login', async (req, res) => {
  const { username, password } = req.body;
  const repo = getRepository(MerchantAccount);
  const merchant = await repo.findOne({ where: { username } });
  if (!merchant || merchant.status !== 'active') return res.json({ code: 40001, data: null, message: '用户名或密码错误' });

  const valid = await bcrypt.compare(password, merchant.password_hash);
  if (!valid) return res.json({ code: 40001, data: null, message: '用户名或密码错误' });

  const payload = { id: merchant.id, type: 'merchant', username: merchant.username, shop_name: merchant.shop_name, module: merchant.module };
  const accessToken = jwt.sign(payload, JWT_SECRET, { expiresIn: '24h' });
  return res.json({ code: 0, data: { accessToken, user: payload }, message: '登录成功' });
});

function masked(phone: string) { return phone.substring(0, 3) + '****' + phone.substring(7); }
