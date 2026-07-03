import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './stores/auth.store';
import AdminLayout from './layouts/AdminLayout';
import MerchantLayout from './layouts/MerchantLayout';
import AdminLogin from './pages/login/AdminLogin';
import MerchantLogin from './pages/login/MerchantLogin';
import Dashboard from './pages/dashboard/Dashboard';
import AdminList from './pages/user/AdminList';
import RoleList from './pages/user/RoleList';
import ApplicationList from './pages/merchant/ApplicationList';
import BannerList from './pages/operation/BannerList';
import CampaignList from './pages/operation/CampaignList';
import AnnouncementList from './pages/operation/AnnouncementList';
import MessageSend from './pages/message/MessageSend';
import TemplateList from './pages/message/TemplateList';
import SettlementList from './pages/finance/SettlementList';
import CommissionConfig from './pages/finance/CommissionConfig';
import GlobalOrderList from './pages/order/GlobalOrderList';
import SystemConfig from './pages/system/SystemConfig';
import SensitiveWords from './pages/system/SensitiveWords';
import OperationLogs from './pages/log/OperationLogs';
import MerchantDashboard from './pages/merchant-backend/MerchantDashboard';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const isLoggedIn = useAuthStore(s => s.isLoggedIn);
  if (!isLoggedIn) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

export default function App() {
  return (
    <Routes>
      {/* 管理员登录 */}
      <Route path="/login" element={<AdminLogin />} />
      <Route path="/merchant/login" element={<MerchantLogin />} />

      {/* 管理后台 */}
      <Route path="/admin" element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="users/admins" element={<AdminList />} />
        <Route path="users/roles" element={<RoleList />} />
        <Route path="applications" element={<ApplicationList />} />
        <Route path="operations/banners" element={<BannerList />} />
        <Route path="operations/campaigns" element={<CampaignList />} />
        <Route path="operations/announcements" element={<AnnouncementList />} />
        <Route path="messages/send" element={<MessageSend />} />
        <Route path="messages/templates" element={<TemplateList />} />
        <Route path="finance/settlements" element={<SettlementList />} />
        <Route path="finance/commission" element={<CommissionConfig />} />
        <Route path="orders" element={<GlobalOrderList />} />
        <Route path="system/settings" element={<SystemConfig />} />
        <Route path="system/sensitive-words" element={<SensitiveWords />} />
        <Route path="logs" element={<OperationLogs />} />
      </Route>

      {/* 商家后台 */}
      <Route path="/merchant" element={<ProtectedRoute><MerchantLayout /></ProtectedRoute>}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<MerchantDashboard />} />
      </Route>

      {/* 默认跳转 */}
      <Route path="/" element={<Navigate to="/admin/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
    </Routes>
  );
}
