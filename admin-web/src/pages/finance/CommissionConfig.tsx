import { useEffect, useState } from 'react';
import { Form, InputNumber, Button, Card, message, Row, Col } from 'antd';
import { financeApi } from '../../services/auth';

const MODULE_LABELS: Record<string, string> = {
  clothing: '衣 - 非遗商品',
  food: '食 - 农产品',
  food_restaurant: '食 - 餐厅预订',
  lodging: '住 - 住宿预订',
  travel_ticket: '行 - 门票',
  travel_route: '行 - 路线套餐',
};

export default function CommissionConfig() {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const fetchConfig = async () => {
    const res: any = await financeApi.getCommission();
    if (res?.data) {
      const values: Record<string, number> = {};
      Object.entries(res.data).forEach(([k, v]) => { values[k] = Number(v) * 100; });
      form.setFieldsValue(values);
    }
  };

  useEffect(() => { fetchConfig(); }, []);

  const handleSave = async (values: any) => {
    setLoading(true);
    try {
      const rates: Record<string, number> = {};
      Object.entries(values).forEach(([k, v]) => { rates[k] = Number(v) / 100; });
      await financeApi.updateCommission(rates);
      message.success('抽佣比例已更新（仅对新订单生效）');
    } catch { } finally { setLoading(false); }
  };

  return (
    <Card title="抽佣比例配置">
      <Form form={form} onFinish={handleSave} layout="horizontal">
        <Row gutter={[24, 8]}>
          {Object.entries(MODULE_LABELS).map(([key, label]) => (
            <Col span={12} key={key}>
              <Form.Item name={key} label={label} rules={[{ required: true }]}>
                <InputNumber min={0} max={100} addonAfter="%" style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          ))}
        </Row>
        <Form.Item>
          <Button type="primary" htmlType="submit" loading={loading}>保存</Button>
        </Form.Item>
      </Form>
    </Card>
  );
}
