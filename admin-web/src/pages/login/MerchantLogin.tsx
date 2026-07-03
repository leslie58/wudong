import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Form, Input, Button, Card, message } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { authApi } from '../../services/auth';
import { useAuthStore } from '../../stores/auth.store';

export default function MerchantLogin() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuthStore();

  const handleSubmit = async (values: { username: string; password: string }) => {
    setLoading(true);
    try {
      const res: any = await authApi.merchantLogin(values);
      if (res.code === 0) {
        login(res.data.accessToken, res.data.user);
        message.success('登录成功');
        navigate('/merchant/dashboard');
      }
    } catch { } finally { setLoading(false); }
  };

  return (
    <div className="login-container">
      <Card className="login-card" title={<h2 style={{ textAlign: 'center', margin: 0 }}>商家管理后台</h2>}>
        <Form onFinish={handleSubmit} size="large">
          <Form.Item name="username" rules={[{ required: true, message: '请输入用户名' }]}>
            <Input prefix={<UserOutlined />} placeholder="用户名" />
          </Form.Item>
          <Form.Item name="password" rules={[{ required: true, message: '请输入密码' }]}>
            <Input.Password prefix={<LockOutlined />} placeholder="密码" />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" block loading={loading}>登录</Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
}
