import { Router } from 'express';

export const merchantRouter = Router();

merchantRouter.get('/merchant/workbench', (_req, res) => {
  res.json({ code: 0, data: { todayOrders: 12, pendingShip: 3, pendingRefund: 1, todayRevenue: 5680 }, message: 'ok' });
});
merchantRouter.get('/merchant/shop', (_req, res) => {
  res.json({ code: 0, data: { name: '', contact: '', description: '' }, message: 'ok' });
});
merchantRouter.put('/merchant/shop', (_req, res) => res.json({ code: 0, data: null, message: '更新成功' }));
merchantRouter.get('/merchant/statistics', (_req, res) => res.json({ code: 0, data: { orders: [], revenue: [] }, message: 'ok' }));
merchantRouter.get('/merchant/notifications', (_req, res) => res.json({ code: 0, data: [], message: 'ok' }));
