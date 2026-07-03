import { Request, Response, NextFunction } from 'express';
import { getRepository } from 'typeorm';
import { OperationLog } from '../entity/operation-log.entity';

const logBlacklist = ['/api/admin/logs'];

export function operationLogMiddleware(req: Request, res: Response, next: NextFunction) {
  const startTime = Date.now();

  res.on('finish', () => {
    const method = req.method.toUpperCase();
    if (!['POST', 'PUT', 'DELETE', 'PATCH'].includes(method)) return;
    if (logBlacklist.some(p => req.path.startsWith(p))) return;

    const user = (req as any).user;
    if (!user) return;

    try {
      const logRepo = getRepository(OperationLog);
      const log = logRepo.create({
        operator_id: user.id || 0,
        operator_type: req.path.includes('/admin/') ? 'admin' : 'merchant',
        module: getModule(req.path),
        action_type: method.toLowerCase(),
        target_type: getTarget(req.path),
        target_id: req.params?.id || '',
        detail: { method, path: req.path, query: req.query, body: req.body },
        ip: req.ip || (req.headers['x-forwarded-for'] as string) || '',
        user_agent: req.headers['user-agent'] || '',
      });
      logRepo.save(log).catch(() => {});
    } catch {}
  });

  next();
}

function getModule(path: string): string {
  const m: Record<string, string> = {
    users: '用户管理', merchants: '商家管理', applications: '入驻审核', roles: '角色权限',
    dashboard: '数据看板', banners: '轮播图', campaigns: '活动', announcements: '公告',
    messages: '消息中心', settlements: '财务结算', orders: '全局订单', config: '系统设置',
    'sensitive-words': '敏感词库', logs: '操作日志',
  };
  for (const [k, v] of Object.entries(m)) { if (path.includes(k)) return v; }
  return '其他';
}

function getTarget(path: string): string {
  const m: Record<string, string> = {
    users: 'user', merchants: 'merchant', applications: 'application', roles: 'role',
    banners: 'banner', campaigns: 'campaign', announcements: 'announcement',
    messages: 'message', settlements: 'settlement', orders: 'order', config: 'config',
  };
  for (const [k, v] of Object.entries(m)) { if (path.includes(k)) return v; }
  return 'other';
}
