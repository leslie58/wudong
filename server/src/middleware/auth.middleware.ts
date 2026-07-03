import { Request, Response, NextFunction } from 'express';
import * as jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'wudong-platform-jwt-secret-2026';

// 白名单路径
const whiteList = [
  '/api/auth/admin/login',
  '/api/auth/admin/sms-code',
  '/api/auth/admin/verify-sms',
  '/api/auth/merchant/login',
  '/api/health',
];

export function authMiddleware(req: Request, res: Response, next: NextFunction) {
  if (whiteList.some(p => req.path.startsWith(p))) {
    return next();
  }

  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ code: 40100, message: '未登录或Token已过期', data: null });
  }

  try {
    const token = authHeader.substring(7);
    const payload = jwt.verify(token, JWT_SECRET);
    (req as any).user = payload;
    next();
  } catch {
    return res.status(401).json({ code: 40101, message: 'Token无效或已过期', data: null });
  }
}
