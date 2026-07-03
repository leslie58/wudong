import { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { Layout, Menu, Button, Avatar, Dropdown, theme } from 'antd';
import {
  DashboardOutlined, TeamOutlined, AuditOutlined, HomeOutlined,
  MessageOutlined, DollarOutlined, OrderedListOutlined,
  SettingOutlined, FileTextOutlined, LogoutOutlined, MenuFoldOutlined,
  MenuUnfoldOutlined, UserOutlined, SafetyOutlined,
} from '@ant-design/icons';
import { useAuthStore } from '../stores/auth.store';

const { Header, Sider, Content } = Layout;

const menuItems = [
  { key: '/admin/dashboard', icon: <DashboardOutlined />, label: '数据看板' },
  {
    key: 'users', icon: <TeamOutlined />, label: '用户管理',
    children: [
      { key: '/admin/users/admins', label: '管理员管理' },
      { key: '/admin/users/roles', label: '角色权限' },
    ],
  },
  { key: '/admin/applications', icon: <AuditOutlined />, label: '商家入驻审核' },
  {
    key: 'operations', icon: <HomeOutlined />, label: '首页运营',
    children: [
      { key: '/admin/operations/banners', label: '轮播图管理' },
      { key: '/admin/operations/campaigns', label: '活动横幅' },
      { key: '/admin/operations/announcements', label: '公告管理' },
    ],
  },
  {
    key: 'messages', icon: <MessageOutlined />, label: '消息中心',
    children: [
      { key: '/admin/messages/send', label: '发送消息' },
      { key: '/admin/messages/templates', label: '模板管理' },
    ],
  },
  { key: '/admin/orders', icon: <OrderedListOutlined />, label: '全局订单' },
  {
    key: 'finance', icon: <DollarOutlined />, label: '财务结算',
    children: [
      { key: '/admin/finance/settlements', label: '结算列表' },
      { key: '/admin/finance/commission', label: '抽佣配置' },
    ],
  },
  {
    key: 'system', icon: <SettingOutlined />, label: '系统设置',
    children: [
      { key: '/admin/system/settings', label: '系统配置' },
      { key: '/admin/system/sensitive-words', label: '敏感词库' },
    ],
  },
  { key: '/admin/logs', icon: <FileTextOutlined />, label: '操作日志' },
];

export default function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { logout, user } = useAuthStore();
  const { token: { colorBgContainer, borderRadiusLG } } = theme.useToken();

  const handleMenuClick = (info: { key: string }) => {
    navigate(info.key);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const userMenu = {
    items: [
      { key: 'profile', label: `${user?.real_name} (${user?.role_name})`, disabled: true },
      { key: 'logout', label: '退出登录', icon: <LogoutOutlined />, danger: true },
    ],
    onClick: (info: { key: string }) => {
      if (info.key === 'logout') handleLogout();
    },
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider trigger={null} collapsible collapsed={collapsed} theme="dark">
        <div style={{ height: 48, margin: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 'bold', fontSize: collapsed ? 14 : 16 }}>
          {collapsed ? '乌东' : '乌东文旅管理后台'}
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[location.pathname]}
          defaultOpenKeys={[location.pathname.split('/').slice(0, 3).join('/')]}
          items={menuItems}
          onClick={handleMenuClick}
        />
      </Sider>
      <Layout>
        <Header style={{ padding: '0 24px', background: colorBgContainer, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Button type="text" icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />} onClick={() => setCollapsed(!collapsed)} />
          <Dropdown menu={userMenu} placement="bottomRight">
            <div style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8 }}>
              <Avatar icon={<UserOutlined />} />
              <span>{user?.real_name || '管理员'}</span>
            </div>
          </Dropdown>
        </Header>
        <Content style={{ margin: 24, padding: 24, background: colorBgContainer, borderRadius: borderRadiusLG, minHeight: 280 }}>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
}
