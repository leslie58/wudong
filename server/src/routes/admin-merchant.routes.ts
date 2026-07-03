import { Router } from 'express';
import { getRepository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { MerchantAccount } from '../entity/merchant-account.entity';
import { MerchantApplication } from '../entity/merchant-application.entity';

export const adminMerchantRouter = Router();

// 商家列表
adminMerchantRouter.get('/admin/merchants', async (req, res) => {
  const repo = getRepository(MerchantAccount);
  const page = parseInt(req.query.page as string) || 1;
  const pageSize = parseInt(req.query.pageSize as string) || 20;
  const [list, total] = await repo.findAndCount({
    order: { created_at: 'DESC' }, skip: (page - 1) * pageSize, take: pageSize,
  });
  return res.json({ code: 0, data: { list, total, page, pageSize }, message: 'ok' });
});

// 商家详情
adminMerchantRouter.get('/admin/merchants/:id', async (req, res) => {
  const m = await getRepository(MerchantAccount).findOne({ where: { id: parseInt(req.params.id) } });
  if (!m) return res.json({ code: 40004, data: null, message: '商家不存在' });
  return res.json({ code: 0, data: m, message: 'ok' });
});

// 修改商家状态
adminMerchantRouter.put('/admin/merchants/:id/status', async (req, res) => {
  await getRepository(MerchantAccount).update(parseInt(req.params.id), { status: req.body.status });
  return res.json({ code: 0, data: null, message: '已更新' });
});

// 入驻申请列表
adminMerchantRouter.get('/admin/applications', async (req, res) => {
  const repo = getRepository(MerchantApplication);
  const page = parseInt(req.query.page as string) || 1;
  const pageSize = parseInt(req.query.pageSize as string) || 20;
  const where: any = {};
  if (req.query.status) where.status = req.query.status;
  const [list, total] = await repo.findAndCount({ where, order: { created_at: 'DESC' }, skip: (page - 1) * pageSize, take: pageSize });
  return res.json({ code: 0, data: { list, total, page, pageSize }, message: 'ok' });
});

// 入驻统计
adminMerchantRouter.get('/admin/applications/stats', async (_req, res) => {
  const repo = getRepository(MerchantApplication);
  const [total, pending, approved, rejected] = await Promise.all([
    repo.count(), repo.count({ where: { status: 'pending' } }), repo.count({ where: { status: 'approved' } }), repo.count({ where: { status: 'rejected' } }),
  ]);
  return res.json({ code: 0, data: { total, pending, approved, rejected }, message: 'ok' });
});

// 申请详情
adminMerchantRouter.get('/admin/applications/:id', async (req, res) => {
  const app = await getRepository(MerchantApplication).findOne({ where: { id: parseInt(req.params.id) } });
  return res.json({ code: 0, data: app, message: 'ok' });
});

// 审核通过
adminMerchantRouter.post('/admin/applications/:id/approve', async (req, res) => {
  const appRepo = getRepository(MerchantApplication);
  const app = await appRepo.findOne({ where: { id: parseInt(req.params.id) } });
  if (!app) return res.json({ code: 40004, data: null, message: '申请不存在' });
  if (app.status !== 'pending') return res.json({ code: 40012, data: null, message: '该申请已处理' });

  app.status = 'approved';
  app.reviewer_id = (req as any).user?.id;
  app.reviewed_at = new Date();
  await appRepo.save(app);

  // 创建商家账号
  const mRepo = getRepository(MerchantAccount);
  const merchant = mRepo.create({
    user_id: app.user_id, username: `m_${app.user_id}_${Date.now() % 10000}`,
    password_hash: await bcrypt.hash('123456', 12), shop_name: app.shop_name,
    module: app.module as any, contact_name: app.contact_name, contact_phone: app.contact_phone,
    business_license_url: app.business_license_url, status: 'active', settled_at: new Date(),
  });
  await mRepo.save(merchant);
  return res.json({ code: 0, data: { merchantId: merchant.id }, message: '审核通过，商家账号已创建' });
});

// 驳回
adminMerchantRouter.post('/admin/applications/:id/reject', async (req, res) => {
  const appRepo = getRepository(MerchantApplication);
  const app = await appRepo.findOne({ where: { id: parseInt(req.params.id) } });
  if (!app || app.status !== 'pending') return res.json({ code: 40012, data: null, message: '申请不存在或已处理' });
  app.status = 'rejected';
  app.reject_reason = req.body.reason;
  app.reviewer_id = (req as any).user?.id;
  app.reviewed_at = new Date();
  await appRepo.save(app);
  return res.json({ code: 0, data: null, message: '已驳回' });
});
