-- 乌东文旅平台 - 初始化数据库
CREATE DATABASE IF NOT EXISTS wudong_platform DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE wudong_platform;

-- 创建基础表（开发环境synchronize会自动建表，此文件供Docker初始化使用）
