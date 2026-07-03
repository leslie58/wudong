import { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { Layout, Menu, Button, Avatar, Dropdown, theme } from 'antd';
import { DashboardOutlined, ShopOutlined, BarChartOutlined, MessageOutlined, SettingOutlined, LogoutOutlined, UserOutlined, MenuFoldOutlined, MenuUnfoldOutlined } from '@ant-design/icons';
import { useAuthStore } from '../stores/auth.store';

const { Header, Sider, Content } = Layout;

const menuItems = [
  { key: '/merchant/dashboard', icon: <DashboardOutlined />, label: '工作台' },
  { key: '/merchant/store', icon: <ShopOutlined />, label: '店铺信息' },
  { key: '/merchant/statistics', icon: <BarChartOutlined />, label: '数据统计' },
  { key: '/merchant/notifications', icon: <MessageOutlined />, label: '消息通知' },
  { key: '/merchant/settings', icon: <SettingOutlined />, label: '账号设置' },
];

export default function MerchantLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { logout, user } = useAuthStore();
  const { token: { colorBgContainer, borderRadiusLG } } = theme.useToken();

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider trigger={null} collapsible collapsed={collapsed} theme="dark">
        <div style={{ height: 48, margin: 16, textAlign: 'center', color: '#fff', fontWeight: 'bold', fontSize: collapsed ? 14 : 16 }}>
          {collapsed ? '商家' : '商家管理后台'}
        </div>
        <Menu theme="dark" mode="inline" selectedKeys={[location.pathname]} items={menuItems} onClick={({ key }) => navigate(key)} />
      </Sider>
      <Layout>
        <Header style={{ padding: '0 24px', background: colorBgContainer, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Button type="text" icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />} onClick={() => setCollapsed(!collapsed)} />
          <Dropdown menu={{ items: [{ key: 'logout', label: '退出登录', icon: <LogoutOutlined />, danger: true }], onClick: () => { logout(); navigate('/merchant/login'); } }}>
            <div style={{ cursor: 'pointer' }}>
              <Avatar icon={<UserOutlined />} /> <span style={{ marginLeft: 8 }}>{user?.username || '商家'}</span>
            </div>
          </Dropdown>
        </Header>
        <Content style={{ margin: 24, padding: 24, background: colorBgContainer, borderRadius: borderRadiusLG }}>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
}
