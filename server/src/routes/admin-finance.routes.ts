import { Router } from 'express';
import { getRepository } from 'typeorm';
import { FinancialRecord } from '../entity/financial-record.entity';
import { SystemConfig } from '../entity/system-config.entity';

export const adminFinanceRouter = Router();

// 结算列表
adminFinanceRouter.get('/admin/finance/settlements', async (req, res) => {
  const page = parseInt(req.query.page as string) || 1;
  const pageSize = parseInt(req.query.pageSize as string) || 20;
  const where: any = {};
  if (req.query.status !== undefined) where.settlement_status = parseInt(req.query.status as string);
  const repo = getRepository(FinancialRecord);
  const [list, total] = await repo.findAndCount({ where, order: { created_at: 'DESC' }, skip: (page - 1) * pageSize, take: pageSize });
  const summary = { totalOrderAmount: list.reduce((s, r) => s + Number(r.order_amount), 0), totalCommission: list.reduce((s, r) => s + Number(r.commission_amount), 0), totalMerchantIncome: list.reduce((s, r) => s + Number(r.merchant_income), 0) };
  res.json({ code: 0, data: { list, total, page, pageSize, summary }, message: 'ok' });
});

// 生成结算
adminFinanceRouter.post('/admin/finance/settlements/generate', async (_req, res) => {
  const repo = getRepository(FinancialRecord);
  const records = await repo.find({ where: { settlement_status: 0 } });
  if (records.length === 0) return res.json({ code: 0, data: { count: 0 }, message: '没有待结算记录' });
  let count = 0;
  for (const r of records) { r.settlement_status = 1; r.settled_at = new Date(); await repo.save(r); count++; }
  res.json({ code: 0, data: { count }, message: `已结算 ${count} 笔` });
});

// 财务报表
adminFinanceRouter.get('/admin/finance/reports', async (req, res) => {
  const repo = getRepository(FinancialRecord);
  const records = await repo.find();
  res.json({ code: 0, data: { totalOrders: records.length, totalAmount: records.reduce((s, r) => s + Number(r.order_amount), 0), totalCommission: records.reduce((s, r) => s + Number(r.commission_amount), 0) }, message: 'ok' });
});

// 抽佣配置
adminFinanceRouter.get('/admin/finance/commission', async (_req, res) => {
  const cfg = await getRepository(SystemConfig).findOne({ where: { config_key: 'commission_rates' } });
  const rates = cfg ? JSON.parse(cfg.config_value) : { clothing: 0.05, food: 0.05, food_restaurant: 0.03, lodging: 0.10, travel_ticket: 0.05, travel_route: 0.08 };
  res.json({ code: 0, data: rates, message: 'ok' });
});
adminFinanceRouter.put('/admin/finance/commission', async (req, res) => {
  const repo = getRepository(SystemConfig);
  let cfg = await repo.findOne({ where: { config_key: 'commission_rates' } });
  if (cfg) { cfg.config_value = JSON.stringify(req.body); }
  else { cfg = repo.create({ config_key: 'commission_rates', config_value: JSON.stringify(req.body), group_name: 'commission', description: '抽佣比例' }); }
  await repo.save(cfg);
  res.json({ code: 0, data: null, message: '抽佣比例已更新（仅对新订单生效）' });
});
