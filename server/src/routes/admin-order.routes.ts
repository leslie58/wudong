import { Router } from 'express';
import { getRepository } from 'typeorm';
import { OperationLog } from '../entity/operation-log.entity';

export const adminOrderRouter = Router();

adminOrderRouter.get('/admin/orders', async (_req, res) => {
  const list = [
    { id: 1001, order_no: 'WD202607030001', order_type: 'goods', module: 'clothing', amount: 299, status: 'paid', merchant_name: '苗银工坊', created_at: '2026-07-03' },
    { id: 1002, order_no: 'WD202607030002', order_type: 'restaurant', module: 'food', amount: 588, status: 'completed', merchant_name: '苗家长桌宴', created_at: '2026-07-03' },
    { id: 1003, order_no: 'WD202607020001', order_type: 'lodging', module: 'lodging', amount: 1280, status: 'paid', merchant_name: '苗寨民宿', created_at: '2026-07-02' },
  ];
  res.json({ code: 0, data: { list, total: list.length, page: 1, pageSize: 20 }, message: 'ok' });
});

adminOrderRouter.get('/admin/orders/abnormal', async (_req, res) => {
  res.json({ code: 0, data: { list: [], total: 0, page: 1, pageSize: 20 }, message: 'ok' });
});

adminOrderRouter.get('/admin/orders/:id', async (req, res) => {
  res.json({ code: 0, data: { id: parseInt(req.params.id), order_no: `WD${req.params.id}`, amount: 299, status: 'paid', timeline: [{ time: '2026-07-03 10:30:00', action: '订单创建' }, { time: '2026-07-03 10:31:00', action: '支付成功' }] }, message: 'ok' });
});

adminOrderRouter.post('/admin/orders/:id/refund-approve', async (req, res) => {
  const { approve, reason } = req.body;
  res.json({ code: 0, data: null, message: approve ? '退款已审批通过' : `退款已拒绝: ${reason || ''}` });
});
