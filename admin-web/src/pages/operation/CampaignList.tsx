import { useEffect, useState } from 'react';
import { Table, Button, Modal, Form, Input, DatePicker, Space, Tag, Popconfirm, message, Image } from 'antd';
import { PlusOutlined, EditOutlined } from '@ant-design/icons';
import { operationApi } from '../../services/auth';
import dayjs from 'dayjs';

const { RangePicker } = DatePicker;

export default function CampaignList() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [form] = Form.useForm();

  const fetchData = async () => {
    setLoading(true);
    try {
      const res: any = await operationApi.getCampaigns({ page: 1, pageSize: 50 });
      if (res?.data) setData(res.data.list);
    } catch { } finally { setLoading(false); }
  };
  useEffect(() => { fetchData(); }, []);

  const handleSave = async (values: any) => {
    try {
      const payload = {
        ...values,
        start_time: values.time_range?.[0]?.toISOString(),
        end_time: values.time_range?.[1]?.toISOString(),
        time_range: undefined,
      };
      if (editing) { await operationApi.updateCampaign(editing.id, payload); }
      else { await operationApi.createCampaign(payload); }
      message.success(editing ? '更新成功' : '创建成功');
      setModalOpen(false); setEditing(null); form.resetFields(); fetchData();
    } catch { }
  };

  const columns = [
    { title: '标题', dataIndex: 'title' },
    { title: '图片', key: 'image', render: (_: any, r: any) => <Image src={r.image_url} width={80} /> },
    { title: '开始时间', dataIndex: 'start_time' },
    { title: '结束时间', dataIndex: 'end_time' },
    { title: '状态', dataIndex: 'status', render: (s: number) => s === 1 ? <Tag color="green">启用</Tag> : <Tag color="red">禁用</Tag> },
    {
      title: '操作', key: 'action',
      render: (_: any, r: any) => (
        <Space>
          <Button type="link" icon={<EditOutlined />} onClick={() => {
            setEditing(r); form.setFieldsValue({ ...r, time_range: r.start_time && r.end_time ? [dayjs(r.start_time), dayjs(r.end_time)] : undefined }); setModalOpen(true);
          }}>编辑</Button>
          <Popconfirm title="确认删除？" onConfirm={async () => { await operationApi.deleteCampaign(r.id); fetchData(); }}>
            <Button type="link" danger>删除</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <Button type="primary" icon={<PlusOutlined />} style={{ marginBottom: 16 }}
        onClick={() => { setEditing(null); form.resetFields(); setModalOpen(true); }}>新增活动</Button>
      <Table columns={columns} dataSource={data} rowKey="id" loading={loading} />

      <Modal title={editing ? '编辑活动' : '新增活动'} open={modalOpen}
        onCancel={() => { setModalOpen(false); setEditing(null); }} onOk={() => form.submit()}>
        <Form form={form} layout="vertical" onFinish={handleSave}>
          <Form.Item name="title" label="标题" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="image_url" label="图片URL" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="jump_link" label="跳转链接"><Input /></Form.Item>
          <Form.Item name="time_range" label="活动时间" rules={[{ required: true }]}>
            <RangePicker showTime style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="sort_order" label="排序" initialValue={0}><Input type="number" /></Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
