import { useState } from 'react';
import { Form, Input, Select, Upload, Button, Card, Steps, message } from 'antd';
import { UploadOutlined } from '@ant-design/icons';

const steps = [
  { title: '选择业务类型' },
  { title: '填写店铺信息' },
  { title: '上传资质材料' },
  { title: '提交成功' },
];

export default function MerchantApply() {
  const [current, setCurrent] = useState(0);
  const [form] = Form.useForm();

  const handleSubmit = () => {
    form.validateFields().then(values => {
      console.log('入驻申请:', values);
      setCurrent(3);
      message.success('申请已提交，请等待审核！');
    });
  };

  return (
    <div style={{ maxWidth: 700, margin: '40px auto', padding: '0 24px' }}>
      <Card title={<h2 style={{ textAlign: 'center', margin: 0 }}>商家入驻申请</h2>}>
        <Steps current={current} items={steps} style={{ marginBottom: 40 }} />

        {current === 0 && (
          <div style={{ textAlign: 'center', padding: 40 }}>
            <Form.Item name="module" rules={[{ required: true, message: '请选择业务类型' }]}>
              <Select placeholder="请选择您的业务类型" size="large" style={{ width: 300 }}>
                <Select.Option value="clothing">衣 - 非遗手工艺品</Select.Option>
                <Select.Option value="food">食 - 餐饮美食/农产品</Select.Option>
                <Select.Option value="lodging">住 - 民宿客栈</Select.Option>
                <Select.Option value="travel">行 - 景区/路线</Select.Option>
              </Select>
            </Form.Item>
            <Button type="primary" size="large" onClick={() => setCurrent(1)}>下一步</Button>
          </div>
        )}

        {current === 1 && (
          <Form form={form} layout="vertical">
            <Form.Item name="shop_name" label="店铺名称" rules={[{ required: true }]}><Input size="large" /></Form.Item>
            <Form.Item name="contact_name" label="联系人" rules={[{ required: true }]}><Input size="large" /></Form.Item>
            <Form.Item name="contact_phone" label="联系电话" rules={[{ required: true, len: 11 }]}><Input size="large" /></Form.Item>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
              <Button onClick={() => setCurrent(0)}>上一步</Button>
              <Button type="primary" onClick={() => setCurrent(2)}>下一步</Button>
            </div>
          </Form>
        )}

        {current === 2 && (
          <div style={{ textAlign: 'center', padding: 20 }}>
            <p style={{ marginBottom: 24, color: '#666' }}>请上传营业执照、身份证等资质材料</p>
            <Upload><Button icon={<UploadOutlined />}>上传营业执照</Button></Upload>
            <Upload style={{ margin: '16px 0' }}><Button icon={<UploadOutlined />}>上传身份证正面</Button></Upload>
            <Upload><Button icon={<UploadOutlined />}>上传身份证反面</Button></Upload>
            <div style={{ marginTop: 24 }}>
              <Button onClick={() => setCurrent(1)} style={{ marginRight: 8 }}>上一步</Button>
              <Button type="primary" onClick={handleSubmit}>提交申请</Button>
            </div>
          </div>
        )}

        {current === 3 && (
          <div style={{ textAlign: 'center', padding: 60 }}>
            <div style={{ fontSize: 72, marginBottom: 24 }}>🎉</div>
            <h2>申请已提交！</h2>
            <p style={{ color: '#666' }}>我们将在1-3个工作日内完成审核，请留意通知。</p>
          </div>
        )}
      </Card>
    </div>
  );
}
