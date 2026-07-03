import { Router } from 'express';
import { getRepository } from 'typeorm';
import { SystemMessage } from '../entity/system-message.entity';
import { MessageTemplate } from '../entity/message-template.entity';

export const adminMessageRouter = Router();

// 发送消息
adminMessageRouter.post('/admin/messages/send', async (req, res) => {
  const { title, content, message_type, user_ids, send_channel } = req.body;
  const repo = getRepository(SystemMessage);
  const messages = (user_ids && user_ids.length > 0)
    ? user_ids.map((uid: number) => repo.create({ user_id: uid, title, content, message_type: message_type || 'system', send_channel: send_channel || 'in_app' }))
    : [repo.create({ user_id: null, title, content, message_type: message_type || 'system', send_channel: send_channel || 'in_app' })];
  await repo.save(messages);
  res.json({ code: 0, data: null, message: '发送成功' });
});

// 模板列表
adminMessageRouter.get('/admin/messages/templates', async (req, res) => {
  const page = parseInt(req.query.page as string) || 1;
  const pageSize = parseInt(req.query.pageSize as string) || 50;
  const repo = getRepository(MessageTemplate);
  const [list, total] = await repo.findAndCount({ order: { created_at: 'DESC' }, skip: (page - 1) * pageSize, take: pageSize });
  res.json({ code: 0, data: { list, total, page, pageSize }, message: 'ok' });
});

// 创建/更新模板
adminMessageRouter.post('/admin/messages/templates', async (req, res) => {
  const template = getRepository(MessageTemplate).create(req.body);
  const saved: any = await getRepository(MessageTemplate).save(template);
  res.json({ code: 0, data: { id: saved.id }, message: '创建成功' });
});
adminMessageRouter.put('/admin/messages/templates/:id', async (req, res) => {
  const repo = getRepository(MessageTemplate);
  const tpl = await repo.findOne({ where: { id: parseInt(req.params.id) } });
  if (!tpl) return res.json({ code: 40004, data: null, message: '不存在' });
  Object.assign(tpl, req.body);
  await repo.save(tpl);
  res.json({ code: 0, data: null, message: '更新成功' });
});
adminMessageRouter.delete('/admin/messages/templates/:id', async (req, res) => {
  await getRepository(MessageTemplate).delete(parseInt(req.params.id));
  res.json({ code: 0, data: null, message: '删除成功' });
});

// 发送历史
adminMessageRouter.get('/admin/messages/history', async (req, res) => {
  const page = parseInt(req.query.page as string) || 1;
  const pageSize = parseInt(req.query.pageSize as string) || 20;
  const repo = getRepository(SystemMessage);
  const [list, total] = await repo.findAndCount({ order: { created_at: 'DESC' }, skip: (page - 1) * pageSize, take: pageSize });
  res.json({ code: 0, data: { list, total, page, pageSize }, message: 'ok' });
});
