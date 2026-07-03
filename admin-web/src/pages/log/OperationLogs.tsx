import { useEffect, useState } from 'react';
import { Table, Select, DatePicker, Tag, Space, Descriptions, Modal, Button } from 'antd';
import { logApi } from '../../services/auth';

const { RangePicker } = DatePicker;

export default function OperationLogs() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [detail, setDetail] = useState<any>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [pagination, setPagination] = useState({ current: 1, pageSize: 20, total: 0 });

  const fetchData = async (page = 1) => {
    setLoading(true);
    try {
      const res: any = await logApi.getList({ page, pageSize: 20, ...filters });
      if (res?.data) { setData(res.data.list); setPagination(p => ({ ...p, current: page, total: res.data.total })); }
    } catch { } finally { setLoading(false); }
  };
  useEffect(() => { fetchData(); }, [filters]);

  const columns = [
    { title: '操作人ID', dataIndex: 'operator_id', width: 90 },
    { title: '用户类型', dataIndex: 'operator_type', width: 80, render: (t: string) => <Tag>{t}</Tag> },
    { title: '模块', dataIndex: 'module', width: 100 },
    { title: '操作类型', dataIndex: 'action_type', width: 80 },
    { title: '目标', key: 'target', width: 100, render: (_: any, r: any) => `${r.target_type}:${r.target_id}` },
    { title: 'IP', dataIndex: 'ip', width: 120 },
    { title: '操作时间', dataIndex: 'created_at', width: 160 },
    {
      title: '详情', key: 'detail', width: 80,
      render: (_: any, r: any) => <Button type="link" onClick={() => { setDetail(r); setDetailOpen(true); }}>查看</Button>,
    },
  ];

  return (
    <div>
      <h2 style={{ marginBottom: 16 }}>操作日志</h2>
      <Space style={{ marginBottom: 16 }}>
        <Select placeholder="用户类型" style={{ width: 120 }} allowClear
          onChange={v => setFilters(f => ({ ...f, operatorType: v || '' }))}
          options={[{ label: '管理员', value: 'admin' }, { label: '商家', value: 'merchant' }]} />
        <Select placeholder="操作模块" style={{ width: 120 }} allowClear
          onChange={v => setFilters(f => ({ ...f, module: v || '' }))}
          options={['用户管理', '商家管理', '入驻审核', '数据看板', '轮播图', '消息中心', '财务结算', '全局订单', '系统设置'].map(m => ({ label: m, value: m }))} />
        <RangePicker onChange={(_, dateStrings) => setFilters(f => ({ ...f, startDate: dateStrings[0], endDate: dateStrings[1] }))} />
      </Space>
      <Table columns={columns} dataSource={data} rowKey="id" loading={loading}
        pagination={pagination} onChange={({ current }) => current && fetchData(current)}
        scroll={{ x: 900 }} />

      <Modal title="操作详情" open={detailOpen} onCancel={() => setDetailOpen(false)} footer={null} width={600}>
        {detail && (
          <Descriptions column={1} bordered size="small">
            <Descriptions.Item label="操作人ID">{detail.operator_id}</Descriptions.Item>
            <Descriptions.Item label="模块">{detail.module}</Descriptions.Item>
            <Descriptions.Item label="操作">{detail.action_type}</Descriptions.Item>
            <Descriptions.Item label="目标">{detail.target_type}:{detail.target_id}</Descriptions.Item>
            <Descriptions.Item label="IP">{detail.ip}</Descriptions.Item>
            <Descriptions.Item label="时间">{detail.created_at}</Descriptions.Item>
            <Descriptions.Item label="详情"><pre style={{ maxHeight: 200, overflow: 'auto' }}>{JSON.stringify(detail.detail, null, 2)}</pre></Descriptions.Item>
          </Descriptions>
        )}
      </Modal>
    </div>
  );
}
