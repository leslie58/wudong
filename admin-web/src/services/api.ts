import axios from 'axios';
import { message } from 'antd';

const api = axios.create({
  baseURL: '/api',
  timeout: 30000,
});

// 请求拦截器：自动添加Token
api.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// 响应拦截器：统一错误处理
api.interceptors.response.use(
  response => response.data,
  error => {
    const { response } = error;
    if (response) {
      switch (response.status) {
        case 401:
          localStorage.clear();
          window.location.href = '/login';
          break;
        case 403:
          message.error('权限不足');
          break;
        case 429:
          message.warning('请求频繁，请稍后重试');
          break;
        default:
          message.error(response.data?.message || '请求失败');
      }
    } else {
      message.error('网络异常，请检查连接');
    }
    return Promise.reject(error);
  }
);

export default api;
