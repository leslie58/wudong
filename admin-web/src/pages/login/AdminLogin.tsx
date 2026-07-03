import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Form, Input, Button, Card, message, Steps } from 'antd';
import { UserOutlined, LockOutlined, PhoneOutlined, SafetyOutlined } from '@ant-design/icons';
import { authApi } from '../../services/auth';
import { useAuthStore } from '../../stores/auth.store';

export default function AdminLogin() {
  const [step, setStep] = useState<'password' | 'sms'>('password');
  const [maskedPhone, setMaskedPhone] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuthStore();

  const handlePasswordSubmit = async (values: { username: string; password: string }) => {
    setLoading(true);
    try {
      const res: any = await authApi.login(values);
      if (res.code === 0 && res.data.needSms) {
        setMaskedPhone(res.data.phone);
        setPhone(res.data.phone);
        setStep('sms');
        message.success('验证码已发送');
      }
    } catch { } finally { setLoading(false); }
  };

  const handleSmsVerify = async (values: { code: string }) => {
    setLoading(true);
    try {
      const res: any = await authApi.verifySms(phone, values.code);
      if (res.code === 0) {
        login(res.data.accessToken, res.data.user);
        message.success('登录成功');
        navigate('/admin/dashboard');
      }
    } catch { } finally { setLoading(false); }
  };

  const handleResendSms = async () => {
    try {
      const res: any = await authApi.sendSmsCode(phone);
      if (res.code === 0) message.success('验证码已重新发送');
    } catch { }
  };

  return (
    <div className="login-container">
      <Card className="login-card" title={<h2 style={{ textAlign: 'center', margin: 0 }}>乌东文旅 · 管理后台</h2>}>
        <Steps current={step === 'password' ? 0 : 1} size="small" style={{ marginBottom: 24 }}
          items={[{ title: '账号验证' }, { title: '短信验证' }]} />

        {step === 'password' ? (
          <Form onFinish={handlePasswordSubmit} size="large">
            <Form.Item name="username" rules={[{ required: true, message: '请输入用户名' }]}>
              <Input prefix={<UserOutlined />} placeholder="用户名" />
            </Form.Item>
            <Form.Item name="password" rules={[{ required: true, message: '请输入密码' }]}>
              <Input.Password prefix={<LockOutlined />} placeholder="密码" />
            </Form.Item>
            <Form.Item>
              <Button type="primary" htmlType="submit" block loading={loading}>下一步</Button>
            </Form.Item>
          </Form>
        ) : (
          <Form onFinish={handleSmsVerify} size="large">
            <div style={{ textAlign: 'center', marginBottom: 16 }}>
              <PhoneOutlined style={{ fontSize: 32, color: '#667eea' }} />
              <p style={{ marginTop: 8, color: '#666' }}>验证码已发送至 {maskedPhone}</p>
            </div>
            <Form.Item name="code" rules={[{ required: true, len: 6, message: '请输入6位验证码' }]}>
              <Input prefix={<SafetyOutlined />} placeholder="短信验证码" maxLength={6} />
            </Form.Item>
            <Form.Item>
              <Button type="primary" htmlType="submit" block loading={loading}>登录</Button>
            </Form.Item>
            <div style={{ textAlign: 'center' }}>
              <Button type="link" onClick={handleResendSms}>重新发送验证码</Button>
              <Button type="link" onClick={() => setStep('password')}>返回上一步</Button>
            </div>
          </Form>
        )}
      </Card>
    </div>
  );
}
