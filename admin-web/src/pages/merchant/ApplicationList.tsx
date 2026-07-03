import { useEffect, useState } from 'react';
import { Table, Tag, Button, Modal, Spin, Descriptions, Space, message, Tabs } from 'antd';
import { CheckOutlined, CloseOutlined, EyeOutlined } from '@ant-design/icons';
import { merchantApi } from '../../services/auth';

export default function ApplicationList() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState({ pending: 0, approved: 0, rejected: 0, total: 0 });
  const [activeTab, setActiveTab] = useState('');
  const [detail, setDetail] = useState<any>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [pagination, setPagination] = useState({ current: 1, pageSize: 20, total: 0 });

  const fetchData = async (page = 1, status?: string) => {
    setLoading(true);
    try {
      const res: any = await merchantApi.getApplications({ page, pageSize: 20, status: status || undefined });
      if (res?.data) { setData(res.data.list); setPagination(p => ({ ...p, current: page, total: res.data.total })); }
    } catch { } finally { setLoading(false); }
  };

  const fetchStats = async () => {
    const res: any = await merchantApi.getApplicationStats();
    if (res?.data) setStats(res.data);
  };

  useEffect(() => { fetchData(); fetchStats(); }, []);
  useEffect(() => { fetchData(1, activeTab); }, [activeTab]);

  const handleView = async (id: number) => {
    const res: any = await merchantApi.getApplicationDetail(id);
    if (res?.data) { setDetail(res.data); setDetailOpen(true); }
  };

  const handleApprove = async (id: number) => {
    try {
      const res: any = await merchantApi.approveApplication(id);
      if (res?.code === 0) { message.success(res.message); fetchData(); fetchStats(); }
    } catch { }
  };

  const handleReject = (id: number) => {
    Modal.confirm({
      title: '驳回申请',
      content: <Input.TextArea id="reject-reason" rows={3} placeholder="请填写驳回原因" />,
      onOk: async () => {
        const reason = (document.getElementById('reject-reason') as HTMLTextAreaElement)?.value || '';
        await merchantApi.rejectApplication(id, reason);
        message.success('已驳回'); fetchData(); fetchStats();
      },
    });
  };

  const columns = [
    { title: '店铺名称', dataIndex: 'shop_name', key: 'shop_name' },
    { title: '模块', dataIndex: 'module', key: 'module', render: (m: string) => {
      const map: Record<string, string> = { clothing: '衣-非遗商品', food: '食-餐饮美食', lodging: '住-住宿预订', travel: '行-线路订票' };
      return map[m] || m;
    }},
    { title: '联系人', dataIndex: 'contact_name', key: 'contact_name' },
    { title: '联系电话', dataIndex: 'contact_phone', key: 'contact_phone' },
    {
      title: '状态', dataIndex: 'status', key: 'status',
      render: (s: string) => s === 'pending' ? <Tag color="orange">待审核</Tag> : s === 'approved' ? <Tag color="green">已通过</Tag> : <Tag color="red">已驳回</Tag>,
    },
    { title: '申请时间', dataIndex: 'created_at', key: 'created_at' },
    {
      title: '操作', key: 'action',
      render: (_: any, r: any) => (
        <Space>
          <Button type="link" icon={<EyeOutlined />} onClick={() => handleView(r.id)}>查看</Button>
          {r.status === 'pending' && (
            <>
              <Button type="link" icon={<CheckOutlined />} style={{ color: 'green' }} onClick={() => handleApprove(r.id)}>通过</Button>
              <Button type="link" icon={<CloseOutlined />} danger onClick={() => handleReject(r.id)}>驳回</Button>
            </>
          )}
        </Space>
      ),
    },
  ];

  const tabItems = [
    { key: '', label: `全部 (${stats.total})` },
    { key: 'pending', label: `待审核 (${stats.pending})` },
    { key: 'approved', label: `已通过 (${stats.approved})` },
    { key: 'rejected', label: `已驳回 (${stats.rejected})` },
  ];

  return (
    <div>
      <h2 style={{ marginBottom: 16 }}>商家入驻审核</h2>
      <Tabs items={tabItems} activeKey={activeTab} onChange={setActiveTab} />
      <Table columns={columns} dataSource={data} rowKey="id" loading={loading}
        pagination={pagination} onChange={({ current }) => current && fetchData(current, activeTab)} />

      <Modal title="申请详情" open={detailOpen} onCancel={() => setDetailOpen(false)} footer={null} width={700}>
        {detail && (
          <Spin spinning={false}>
            <Descriptions column={2} bordered size="small">
              <Descriptions.Item label="店铺名称">{detail.shop_name}</Descriptions.Item>
              <Descriptions.Item label="业务模块">{detail.module}</Descriptions.Item>
              <Descriptions.Item label="联系人">{detail.contact_name}</Descriptions.Item>
              <Descriptions.Item label="联系电话">{detail.contact_phone}</Descriptions.Item>
              <Descriptions.Item label="状态">{detail.status}</Descriptions.Item>
              <Descriptions.Item label="申请时间">{detail.created_at}</Descriptions.Item>
              {detail.reject_reason && <Descriptions.Item label="驳回原因" span={2}>{detail.reject_reason}</Descriptions.Item>}
            </Descriptions>
            {detail.status === 'pending' && (
              <Space style={{ marginTop: 16 }}>
                <Button type="primary" icon={<CheckOutlined />} onClick={() => { handleApprove(detail.id); setDetailOpen(false); }}>审核通过</Button>
                <Button danger icon={<CloseOutlined />} onClick={() => { handleReject(detail.id); setDetailOpen(false); }}>驳回</Button>
              </Space>
            )}
          </Spin>
        )}
      </Modal>
    </div>
  );
}
