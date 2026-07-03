import { useEffect, useState } from 'react';
import { Form, Input, Button, Card, message, Tabs } from 'antd';
import { systemApi } from '../../services/auth';

export default function SystemConfig() {
  return (
    <div>
      <h2 style={{ marginBottom: 16 }}>系统设置</h2>
      <Tabs items={[
        { key: 'payment', label: '支付配置', children: <ConfigTab group="payment" /> },
        { key: 'sms', label: '短信配置', children: <ConfigTab group="sms" /> },
        { key: 'shipping', label: '运费模板', children: <ConfigTab group="shipping" /> },
      ]} />
    </div>
  );
}

function ConfigTab({ group }: { group: string }) {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    systemApi.getConfig(group).then((res: any) => {
      if (res?.data) {
        const values: Record<string, string> = {};
        Object.entries(res.data).forEach(([k, v]) => { values[`v_${k}`] = v as string; });
        form.setFieldsValue(values);
      }
    });
  }, [group]);

  const handleSave = async (values: any) => {
    setLoading(true);
    try {
      for (const [key, value] of Object.entries(values)) {
        const configKey = key.replace('v_', '');
        await systemApi.saveConfig(group, configKey, value);
      }
      message.success('配置已保存');
    } catch { } finally { setLoading(false); }
  };

  const groupFields: Record<string, { key: string; label: string }[]> = {
    payment: [
      { key: 'mch_id', label: '微信支付商户号' },
      { key: 'api_key', label: 'API密钥' },
      { key: 'app_id', label: '小程序AppID' },
    ],
    sms: [
      { key: 'access_key_id', label: 'AccessKey ID' },
      { key: 'sign_name', label: '短信签名' },
      { key: 'template_code', label: '模板编码' },
    ],
    shipping: [
      { key: 'first_weight', label: '首重(kg)' },
      { key: 'first_price', label: '首重价格(元)' },
      { key: 'additional_price', label: '续重价格(元/kg)' },
    ],
  };

  return (
    <Card>
      <Form form={form} layout="vertical" onFinish={handleSave} style={{ maxWidth: 500 }}>
        {(groupFields[group] || []).map(f => (
          <Form.Item key={f.key} name={`v_${f.key}`} label={f.label}>
            <Input />
          </Form.Item>
        ))}
        <Form.Item><Button type="primary" htmlType="submit" loading={loading}>保存</Button></Form.Item>
      </Form>
    </Card>
  );
}
