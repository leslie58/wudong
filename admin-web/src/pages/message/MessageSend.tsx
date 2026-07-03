import { useState } from 'react';
import { Form, Input, Select, Button, Card, message } from 'antd';
import { SendOutlined } from '@ant-design/icons';
import { messageApi } from '../../services/auth';

export default function MessageSend() {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const handleSend = async (values: any) => {
    setLoading(true);
    try {
      const userIds = values.user_ids
        ? values.user_ids.split(',').map((s: string) => parseInt(s.trim())).filter(Boolean)
        : undefined;

      const res: any = await messageApi.send({
        title: values.title,
        content: values.content,
        message_type: values.message_type || 'system',
        user_ids: userIds,
        send_channel: values.send_channel || 'in_app',
      });
      if (res?.code === 0) {
        message.success('消息发送成功');
        form.resetFields();
      }
    } catch { } finally { setLoading(false); }
  };

  return (
    <Card title="发送系统消息">
      <Form form={form} layout="vertical" onFinish={handleSend} style={{ maxWidth: 600 }}>
        <Form.Item name="title" label="消息标题" rules={[{ required: true }]}>
          <Input placeholder="请输入标题" />
        </Form.Item>
        <Form.Item name="content" label="消息内容" rules={[{ required: true }]}>
          <Input.TextArea rows={4} placeholder="请输入消息内容" />
        </Form.Item>
        <Form.Item name="message_type" label="消息类型" initialValue="system">
          <Select options={[
            { label: '系统消息', value: 'system' }, { label: '订单消息', value: 'order' },
            { label: '退款消息', value: 'refund' }, { label: '互动消息', value: 'interaction' },
          ]} />
        </Form.Item>
        <Form.Item name="user_ids" label="指定用户ID（逗号分隔，留空则群发）">
          <Input placeholder="例如: 1,2,3" />
        </Form.Item>
        <Form.Item name="send_channel" label="发送渠道" initialValue="in_app">
          <Select options={[{ label: '站内消息', value: 'in_app' }, { label: '短信', value: 'sms' }]} />
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit" icon={<SendOutlined />} loading={loading}>发送</Button>
        </Form.Item>
      </Form>
    </Card>
  );
}
