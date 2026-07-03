import { Router } from 'express';
import { getRepository } from 'typeorm';
import { Banner } from '../entity/banner.entity';
import { Campaign } from '../entity/campaign.entity';
import { Announcement } from '../entity/announcement.entity';

export const adminOperationRouter = Router();

function crudRoutes(router: Router, path: string, Entity: any) {
  router.get(`/admin/operations/${path}`, async (req, res) => {
    const page = parseInt(req.query.page as string) || 1;
    const pageSize = parseInt(req.query.pageSize as string) || 50;
    const repo = getRepository(Entity);
    const [list, total] = await repo.findAndCount({ order: { sort_order: 'ASC', created_at: 'DESC' }, skip: (page - 1) * pageSize, take: pageSize });
    res.json({ code: 0, data: { list, total, page, pageSize }, message: 'ok' });
  });
  router.post(`/admin/operations/${path}`, async (req, res) => {
    const entity: any = getRepository(Entity).create(req.body);
    const saved: any = await getRepository(Entity).save(entity);
    res.json({ code: 0, data: { id: saved.id }, message: '创建成功' });
  });
  router.put(`/admin/operations/${path}/:id`, async (req, res) => {
    const repo = getRepository(Entity);
    const item = await repo.findOne({ where: { id: parseInt(req.params.id) } });
    if (!item) return res.json({ code: 40004, data: null, message: '不存在' });
    Object.assign(item, req.body);
    await repo.save(item);
    res.json({ code: 0, data: null, message: '更新成功' });
  });
  router.delete(`/admin/operations/${path}/:id`, async (req, res) => {
    await getRepository(Entity).delete(parseInt(req.params.id));
    res.json({ code: 0, data: null, message: '删除成功' });
  });
}

crudRoutes(adminOperationRouter, 'banners', Banner);
crudRoutes(adminOperationRouter, 'campaigns', Campaign);

// 公告（有特殊的推送逻辑）
adminOperationRouter.get('/admin/operations/announcements', async (req, res) => {
  const page = parseInt(req.query.page as string) || 1;
  const pageSize = parseInt(req.query.pageSize as string) || 50;
  const repo = getRepository(Announcement);
  const [list, total] = await repo.findAndCount({ order: { priority: 'DESC', created_at: 'DESC' }, skip: (page - 1) * pageSize, take: pageSize });
  res.json({ code: 0, data: { list, total, page, pageSize }, message: 'ok' });
});
adminOperationRouter.post('/admin/operations/announcements', async (req, res) => {
  const entity: any = getRepository(Announcement).create({ ...req.body, publisher_id: (req as any).user?.id });
  if (entity.status === 1) entity.published_at = new Date();
  const saved: any = await getRepository(Announcement).save(entity);
  res.json({ code: 0, data: { id: saved.id }, message: '创建成功' });
});
adminOperationRouter.put('/admin/operations/announcements/:id', async (req, res) => {
  const repo = getRepository(Announcement);
  const item: any = await repo.findOne({ where: { id: parseInt(req.params.id) } });
  if (!item) return res.json({ code: 40004, data: null, message: '不存在' });
  Object.assign(item, req.body);
  if (req.body.status === 1 && !item.published_at) item.published_at = new Date();
  await repo.save(item as any);
  res.json({ code: 0, data: null, message: '更新成功' });
});
adminOperationRouter.delete('/admin/operations/announcements/:id', async (req, res) => {
  await getRepository(Announcement).delete(parseInt(req.params.id));
  res.json({ code: 0, data: null, message: '删除成功' });
});
adminOperationRouter.post('/admin/operations/announcements/:id/push', async (req, res) => {
  const repo = getRepository(Announcement);
  const announce = await repo.findOne({ where: { id: parseInt(req.params.id) } });
  if (!announce) return res.json({ code: 40004, data: null, message: '不存在' });
  announce.is_pushed = 1;
  announce.status = 1;
  if (!announce.published_at) announce.published_at = new Date();
  await repo.save(announce);
  res.json({ code: 0, data: null, message: '推送成功' });
});
