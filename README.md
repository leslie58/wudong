# 乌东文旅"衣食住行"综合服务平台

## 项目简介

乌东文旅是一站式苗寨数字化文旅服务平台，覆盖"衣、食、住、行"全业务链路。本项目为**模块6：平台管理后台**，负责平台全局管理与公共后台框架。

## 技术栈

| 端 | 技术 | 说明 |
|---|---|---|
| 后端 | Midway.js v3 + TypeORM + MySQL + Redis | Node.js TypeScript全栈框架 |
| 管理后台 | React 18 + Ant Design 5 + Vite | 管理员+商家后台 |
| 公开Web | React 18 + Ant Design 5 | 平台首页、商家入驻 |
| 小程序 | 微信小程序原生 | 管理员移动端 |

## 项目结构

```
wudong-platform/
├── server/          # 后端服务 (Midway.js)
├── admin-web/       # 管理后台 (React)
├── web/             # 公开页面 (React)
├── miniprogram/     # 微信小程序
└── docs/            # 文档
```

## 快速启动

### 环境要求
- Node.js 18+
- MySQL 8.0+
- Redis 6.0+

### 后端启动
```bash
cd server
npm install
# 配置数据库连接 (src/config/config.default.ts)
npm run dev        # 开发模式 http://localhost:7001
```

### 管理后台启动
```bash
cd admin-web
npm install
npm run dev        # http://localhost:3000
```

### 公开Web启动
```bash
cd web
npm install
npm run dev        # http://localhost:3001
```

## 功能模块

- ✅ 管理员登录（密码+短信2FA）
- ✅ RBAC角色权限管理
- ✅ 商家入驻审核
- ✅ 首页运营（轮播图/活动/公告）
- ✅ 消息中心
- ✅ 财务结算（T+7/T+15）
- ✅ 全局订单查询
- ✅ 系统设置（抽佣/支付/短信/敏感词）
- ✅ 操作日志（不可删除）
- ✅ 商家后台框架

## 开发团队

第6组 - 平台管理后台模块
