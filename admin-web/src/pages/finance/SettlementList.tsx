import { useEffect, useState } from 'react';
import { Table, Button, Tag, Space, message } from 'antd';
import { financeApi } from '../../services/auth';

export default function SettlementList() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState({ totalOrderAmount: 0, totalCommission: 0, totalMerchantIncome: 0 });

  const fetchData = async () => {
    setLoading(true);
    try {
      const res: any = await financeApi.getSettlements({ page: 1, pageSize: 100 });
      if (res?.data) { setData(res.data.list); setSummary(res.data.summary); }
    } catch { } finally { setLoading(false); }
  };
  useEffect(() => { fetchData(); }, []);

  const handleGenerate = async () => {
    const res: any = await financeApi.generateSettlement();
    message.success(res?.message || '操作成功');
    fetchData();
  };

  const columns = [
    { title: '订单ID', dataIndex: 'order_id' },
    { title: '商家ID', dataIndex: 'merchant_id' },
    { title: '模块', dataIndex: 'module' },
    { title: '订单金额', dataIndex: 'order_amount', render: (v: string) => `¥${Number(v).toFixed(2)}` },
    { title: '抽佣比例', dataIndex: 'commission_rate', render: (v: number) => `${(v * 100).toFixed(1)}%` },
    { title: '平台抽佣', dataIndex: 'commission_amount', render: (v: string) => `¥${Number(v).toFixed(2)}` },
    { title: '商家收入', dataIndex: 'merchant_income', render: (v: string) => `¥${Number(v).toFixed(2)}` },
    { title: '结算周期', dataIndex: 'settlement_cycle' },
    {
      title: '状态', dataIndex: 'settlement_status',
      render: (s: number) => s === 1 ? <Tag color="green">已结算</Tag> : <Tag color="orange">待结算</Tag>,
    },
  ];

  return (
    <div>
      <Space style={{ marginBottom: 16 }}>
        <Button type="primary" onClick={handleGenerate}>生成结算单</Button>
      </Space>
      <Space style={{ marginBottom: 16, marginLeft: 16 }}>
        <Tag>总订单金额: ¥{summary.totalOrderAmount.toLocaleString()}</Tag>
        <Tag color="blue">平台抽佣: ¥{summary.totalCommission.toLocaleString()}</Tag>
        <Tag color="green">商家收入: ¥{summary.totalMerchantIncome.toLocaleString()}</Tag>
      </Space>
      <Table columns={columns} dataSource={data} rowKey="id" loading={loading} scroll={{ x: 1200 }} />
    </div>
  );
}
