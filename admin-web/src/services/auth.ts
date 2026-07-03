import api from './api';

export const authApi = {
  login: (data: { username: string; password: string }) =>
    api.post('/auth/admin/login', data),
  sendSmsCode: (phone: string) =>
    api.post('/auth/admin/sms-code', { phone }),
  verifySms: (phone: string, code: string) =>
    api.post('/auth/admin/verify-sms', { phone, code }),
  getCurrent: () => api.get('/auth/admin/current'),
  refreshToken: (refreshToken: string) =>
    api.post('/auth/admin/refresh', { refreshToken }),
  logout: () => api.post('/auth/admin/logout'),
  merchantLogin: (data: { username: string; password: string }) =>
    api.post('/auth/merchant/login', data),
};

export const dashboardApi = {
  overview: () => api.get('/admin/dashboard/overview'),
  ordersTrend: (days?: number) => api.get('/admin/dashboard/orders', { params: { days } }),
  usersTrend: (days?: number) => api.get('/admin/dashboard/users', { params: { days } }),
  contentStats: () => api.get('/admin/dashboard/content'),
  merchantStats: () => api.get('/admin/dashboard/merchants'),
  financeOverview: () => api.get('/admin/dashboard/finance'),
};

export const userApi = {
  getAdmins: (params: any) => api.get('/admin/users/admins', { params }),
  createAdmin: (data: any) => api.post('/admin/users/admins', data),
  updateAdminStatus: (id: number, status: number) => api.put(`/admin/users/admins/${id}/status`, { status }),
  getRoles: () => api.get('/admin/users/roles'),
  createRole: (data: any) => api.post('/admin/users/roles', data),
  updateRole: (id: number, data: any) => api.put(`/admin/users/roles/${id}`, data),
  deleteRole: (id: number) => api.delete(`/admin/users/roles/${id}`),
};

export const merchantApi = {
  getList: (params: any) => api.get('/admin/merchants', { params }),
  getDetail: (id: number) => api.get(`/admin/merchants/${id}`),
  updateStatus: (id: number, status: string) => api.put(`/admin/merchants/${id}/status`, { status }),
  getApplications: (params: any) => api.get('/admin/applications', { params }),
  getApplicationStats: () => api.get('/admin/applications/stats'),
  getApplicationDetail: (id: number) => api.get(`/admin/applications/${id}`),
  approveApplication: (id: number) => api.post(`/admin/applications/${id}/approve`),
  rejectApplication: (id: number, reason: string) => api.post(`/admin/applications/${id}/reject`, { reason }),
};

export const operationApi = {
  getBanners: (params: any) => api.get('/admin/operations/banners', { params }),
  createBanner: (data: any) => api.post('/admin/operations/banners', data),
  updateBanner: (id: number, data: any) => api.put(`/admin/operations/banners/${id}`, data),
  deleteBanner: (id: number) => api.delete(`/admin/operations/banners/${id}`),
  getCampaigns: (params: any) => api.get('/admin/operations/campaigns', { params }),
  createCampaign: (data: any) => api.post('/admin/operations/campaigns', data),
  updateCampaign: (id: number, data: any) => api.put(`/admin/operations/campaigns/${id}`, data),
  deleteCampaign: (id: number) => api.delete(`/admin/operations/campaigns/${id}`),
  getAnnouncements: (params: any) => api.get('/admin/operations/announcements', { params }),
  createAnnouncement: (data: any) => api.post('/admin/operations/announcements', data),
  updateAnnouncement: (id: number, data: any) => api.put(`/admin/operations/announcements/${id}`, data),
  pushAnnouncement: (id: number) => api.post(`/admin/operations/announcements/${id}/push`),
};

export const messageApi = {
  send: (data: any) => api.post('/admin/messages/send', data),
  getTemplates: (params: any) => api.get('/admin/messages/templates', { params }),
  saveTemplate: (data: any) => data.id ? api.put(`/admin/messages/templates/${data.id}`, data) : api.post('/admin/messages/templates', data),
  deleteTemplate: (id: number) => api.delete(`/admin/messages/templates/${id}`),
  getHistory: (params: any) => api.get('/admin/messages/history', { params }),
};

export const financeApi = {
  getSettlements: (params: any) => api.get('/admin/finance/settlements', { params }),
  generateSettlement: (data?: any) => api.post('/admin/finance/settlements/generate', data),
  getReports: (params: any) => api.get('/admin/finance/reports', { params }),
  getCommission: () => api.get('/admin/finance/commission'),
  updateCommission: (rates: any) => api.put('/admin/finance/commission', rates),
};

export const orderApi = {
  getList: (params: any) => api.get('/admin/orders', { params }),
  getAbnormal: (params: any) => api.get('/admin/orders/abnormal', { params }),
  getDetail: (id: number) => api.get(`/admin/orders/${id}`),
  refundApprove: (id: number, data: any) => api.post(`/admin/orders/${id}/refund-approve`, data),
};

export const systemApi = {
  getConfig: (group: string) => api.get(`/admin/system/config/${group}`),
  saveConfig: (group: string, data: any) => api.put(`/admin/system/config/${group}`, data),
  getSensitiveWords: (params: any) => api.get('/admin/system/sensitive-words', { params }),
  addSensitiveWord: (word: string) => api.post('/admin/system/sensitive-words', { word }),
  deleteSensitiveWord: (word: string) => api.delete('/admin/system/sensitive-words', { params: { word } }),
  importSensitiveWords: (words: string[]) => api.post('/admin/system/sensitive-words/import', { words }),
};

export const logApi = {
  getList: (params: any) => api.get('/admin/logs', { params }),
};
