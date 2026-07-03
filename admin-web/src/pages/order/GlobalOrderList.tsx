import { useEffect, useState } from 'react';
import { Table, Tag, Space, Select, Input, Button, Modal, Descriptions, message } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { orderApi } from '../../services/auth';

const ORDER_TYPE_MAP: Record<string, string> = {
  goods: '商品订单', restaurant: '餐位预订', lodging: '住宿预订', ticket: '门票订单', route: '路线订单',
};
const STATUS_MAP: Record<string, { color: string; label: string }> = {
  pending_payment: { color: 'orange', label: '待支付' },
  paid: { color: 'blue', label: '已支付' },
  completed: { color: 'green', label: '已完成' },
  refunded: { color: 'red', label: '已退款' },
  cancelled: { color: 'default', label: '已取消' },
};

export default function GlobalOrderList() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [detail, setDetail] = useState<any>(null);
  const [filters, setFilters] = useState<Record<string, string>>({});

  const fetchData = async () => {
    setLoading(true);
    try {
      const res: any = await orderApi.getList({ page: 1, pageSize: 50, ...filters });
      if (res?.data) setData(res.data.list);
    } catch { } finally { setLoading(false); }
  };

  useEffect(() => { fetchData(); }, [filters]);

  const handleViewDetail = async (id: number) => {
    const res: any = await orderApi.getDetail(id);
    if (res?.data) { setDetail(res.data); setDetailOpen(true); }
  };

  const handleRefund = (id: number, approve: boolean) => {
    Modal.confirm({
      title: approve ? '确认退款' : '拒绝退款',
      onOk: async () => {
        const res: any = await orderApi.refundApprove(id, { approve, reason: approve ? '' : '平台审核不通过' });
        message.success(res?.message);
        fetchData();
      },
    });
  };

  const columns = [
    { title: '订单号', dataIndex: 'order_no' },
    { title: '类型', dataIndex: 'order_type', render: (t: string) => ORDER_TYPE_MAP[t] || t },
    { title: '归属模块', dataIndex: 'module' },
    { title: '金额', dataIndex: 'amount', render: (a: number) => `¥${a?.toFixed(2)}` },
    {
      title: '状态', dataIndex: 'status',
      render: (s: string) => {
        const m = STATUS_MAP[s] || { color: 'default', label: s };
        return <Tag color={m.color}>{m.label}</Tag>;
      },
    },
    { title: '商家', dataIndex: 'merchant_name' },
    { title: '时间', dataIndex: 'created_at' },
    {
      title: '操作', key: 'action',
      render: (_: any, r: any) => (
        <Space>
          <Button type="link" onClick={() => handleViewDetail(r.id)}>详情</Button>
          {r.status === 'refunded' && <Button type="link" danger onClick={() => handleRefund(r.id, false)}>拒绝退款</Button>}
        </Space>
      ),
    },
  ];

  return (
    <div>
      <Space style={{ marginBottom: 16 }}>
        <Input.Search placeholder="订单号搜索" style={{ width: 200 }}
          onSearch={v => setFilters(f => ({ ...f, keyword: v }))} enterButton={<SearchOutlined />} />
        <Select placeholder="订单类型" style={{ width: 120 }} allowClear
          onChange={v => setFilters(f => ({ ...f, module: v || '' }))}
          options={Object.entries(ORDER_TYPE_MAP).map(([k, v]) => ({ label: v, value: k }))} />
      </Space>
      <Table columns={columns} dataSource={data} rowKey="id" loading={loading} />

      <Modal title="订单详情" open={detailOpen} onCancel={() => setDetailOpen(false)} footer={null}>
        {detail && (
          <Descriptions column={1} bordered size="small">
            <Descriptions.Item label="订单号">{detail.order_no}</Descriptions.Item>
            <Descriptions.Item label="金额">¥{detail.amount}</Descriptions.Item>
            <Descriptions.Item label="状态">{STATUS_MAP[detail.status]?.label}</Descriptions.Item>
          </Descriptions>
        )}
      </Modal>
    </div>
  );
}
