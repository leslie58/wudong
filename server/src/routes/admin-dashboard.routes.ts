import { Router } from 'express';

export const adminDashboardRouter = Router();

adminDashboardRouter.get('/admin/dashboard/overview', (_req, res) => {
  res.json({ code: 0, data: {
    today: { dau: 1256, newUsers: 89, orders: 234, gmv: 52860.50 },
    thisWeek: { dau: 1580, newUsers: 623, orders: 1820, gmv: 385600 },
    thisMonth: { dau: 2100, newUsers: 2800, orders: 8500, gmv: 1680000 },
    growth: { dau: 12.5, newUsers: 8.3, orders: 15.2, gmv: 22.8 },
  }, message: 'ok' });
});

adminDashboardRouter.get('/admin/dashboard/orders', (req, res) => {
  const days = parseInt(req.query.days as string) || 7;
  const trend: any[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(); d.setDate(d.getDate() - i);
    trend.push({ date: d.toISOString().split('T')[0], count: 200 + Math.floor(Math.random() * 150), gmv: 20000 + Math.floor(Math.random() * 30000) });
  }
  res.json({ code: 0, data: trend, message: 'ok' });
});

adminDashboardRouter.get('/admin/dashboard/users', (req, res) => {
  const days = parseInt(req.query.days as string) || 7;
  const trend: any[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(); d.setDate(d.getDate() - i);
    trend.push({ date: d.toISOString().split('T')[0], newUsers: 50 + Math.floor(Math.random() * 100), activeUsers: 800 + Math.floor(Math.random() * 400) });
  }
  res.json({ code: 0, data: trend, message: 'ok' });
});

adminDashboardRouter.get('/admin/dashboard/content', (_req, res) => {
  res.json({ code: 0, data: { totalPosts: 1560, totalLikes: 28500, totalComments: 12600, totalTopics: 45, todayNewPosts: 23 }, message: 'ok' });
});

adminDashboardRouter.get('/admin/dashboard/merchants', (_req, res) => {
  res.json({ code: 0, data: {
    totalMerchants: 120, activeMerchants: 95, clothing: 35, food: 40, lodging: 28, travel: 17,
    topMerchants: [{ name: '苗银工坊', orders: 520, gmv: 156000 }, { name: '苗家长桌宴', orders: 480, gmv: 96000 }, { name: '苗寨民宿', orders: 350, gmv: 280000 }],
  }, message: 'ok' });
});

adminDashboardRouter.get('/admin/dashboard/finance', (_req, res) => {
  res.json({ code: 0, data: { totalRevenue: 1680000, platformIncome: 126000, pendingSettlement: 235000, settledAmount: 1420000 }, message: 'ok' });
});
