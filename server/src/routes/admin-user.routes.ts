import { Router } from 'express';
import { getRepository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { AdminAccount } from '../entity/admin-account.entity';
import { Role } from '../entity/role.entity';

export const adminUserRouter = Router();

// 管理员列表
adminUserRouter.get('/admin/users/admins', async (req, res) => {
  const repo = getRepository(AdminAccount);
  const page = parseInt(req.query.page as string) || 1;
  const pageSize = parseInt(req.query.pageSize as string) || 20;
  const keyword = req.query.keyword as string;

  const qb = repo.createQueryBuilder('a').leftJoinAndSelect('a.role', 'role');
  if (keyword) qb.andWhere('(a.username LIKE :kw OR a.real_name LIKE :kw)', { kw: `%${keyword}%` });

  const [list, total] = await qb.orderBy('a.created_at', 'DESC').skip((page - 1) * pageSize).take(pageSize).getManyAndCount();
  const safe = list.map(a => ({ ...a, phone: a.phone?.substring(0, 3) + '****' + a.phone?.substring(7), password_hash: undefined }));
  return res.json({ code: 0, data: { list: safe, total, page, pageSize }, message: 'ok' });
});

// 新增管理员
adminUserRouter.post('/admin/users/admins', async (req, res) => {
  const repo = getRepository(AdminAccount);
  const { username, password, real_name, phone, email, role_id } = req.body;
  const exists = await repo.findOne({ where: { username } });
  if (exists) return res.json({ code: 40010, data: null, message: '用户名已存在' });

  const admin = repo.create({ username, password_hash: await bcrypt.hash(password, 12), real_name, phone, email, role_id });
  await repo.save(admin);
  return res.json({ code: 0, data: { id: admin.id }, message: '创建成功' });
});

// 修改状态
adminUserRouter.put('/admin/users/admins/:id/status', async (req, res) => {
  const repo = getRepository(AdminAccount);
  await repo.update(parseInt(req.params.id), { status: req.body.status });
  return res.json({ code: 0, data: null, message: req.body.status === 1 ? '已启用' : '已禁用' });
});

// 角色列表
adminUserRouter.get('/admin/users/roles', async (_req, res) => {
  const roles = await getRepository(Role).find({ order: { created_at: 'ASC' } });
  return res.json({ code: 0, data: roles, message: 'ok' });
});

// 创建角色
adminUserRouter.post('/admin/users/roles', async (req, res) => {
  const repo = getRepository(Role);
  const { name, code, permissions, description } = req.body;
  const exists = await repo.findOne({ where: [{ name }, { code }] });
  if (exists) return res.json({ code: 40010, data: null, message: '角色名或编码已存在' });
  const role = repo.create({ name, code, permissions, description });
  await repo.save(role);
  return res.json({ code: 0, data: { id: role.id }, message: '创建成功' });
});

// 更新角色
adminUserRouter.put('/admin/users/roles/:id', async (req, res) => {
  const repo = getRepository(Role);
  const role = await repo.findOne({ where: { id: parseInt(req.params.id) } });
  if (!role) return res.json({ code: 40004, data: null, message: '角色不存在' });
  if (role.is_system) return res.json({ code: 40011, data: null, message: '系统角色不可修改' });
  Object.assign(role, req.body);
  await repo.save(role);
  return res.json({ code: 0, data: null, message: '更新成功' });
});

// 删除角色
adminUserRouter.delete('/admin/users/roles/:id', async (req, res) => {
  const repo = getRepository(Role);
  const role = await repo.findOne({ where: { id: parseInt(req.params.id) } });
  if (!role) return res.json({ code: 40004, data: null, message: '角色不存在' });
  if (role.is_system) return res.json({ code: 40011, data: null, message: '系统角色不可删除' });
  await repo.remove(role);
  return res.json({ code: 0, data: null, message: '删除成功' });
});
