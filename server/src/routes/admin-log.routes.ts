import { Router } from 'express';
import { getRepository } from 'typeorm';
import { OperationLog } from '../entity/operation-log.entity';

export const adminLogRouter = Router();

adminLogRouter.get('/admin/logs', async (req, res) => {
  const page = parseInt(req.query.page as string) || 1;
  const pageSize = parseInt(req.query.pageSize as string) || 20;
  const qb = getRepository(OperationLog).createQueryBuilder('log');

  if (req.query.operatorType) qb.andWhere('log.operator_type = :t', { t: req.query.operatorType });
  if (req.query.module) qb.andWhere('log.module = :m', { m: req.query.module });
  if (req.query.startDate && req.query.endDate) qb.andWhere('log.created_at BETWEEN :s AND :e', { s: req.query.startDate + ' 00:00:00', e: req.query.endDate + ' 23:59:59' });

  const [list, total] = await qb.orderBy('log.created_at', 'DESC').skip((page - 1) * pageSize).take(pageSize).getManyAndCount();
  res.json({ code: 0, data: { list, total, page, pageSize }, message: 'ok' });
});
