import { useEffect, useState } from 'react';
import { Table, Button, Modal, Form, Input, Select, Space, Tag, Popconfirm, message } from 'antd';
import { PlusOutlined, EditOutlined, SendOutlined } from '@ant-design/icons';
import { operationApi } from '../../services/auth';

export default function AnnouncementList() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [form] = Form.useForm();

  const fetchData = async () => {
    setLoading(true);
    try {
      const res: any = await operationApi.getAnnouncements({ page: 1, pageSize: 50 });
      if (res?.data) setData(res.data.list);
    } catch { } finally { setLoading(false); }
  };
  useEffect(() => { fetchData(); }, []);

  const handleSave = async (values: any) => {
    try {
      if (editing) { await operationApi.updateAnnouncement(editing.id, values); }
      else { await operationApi.createAnnouncement(values); }
      message.success(editing ? '更新成功' : '创建成功');
      setModalOpen(false); setEditing(null); form.resetFields(); fetchData();
    } catch { }
  };

  const columns = [
    { title: '标题', dataIndex: 'title' },
    { title: '优先级', dataIndex: 'priority', render: (p: number) => p === 2 ? <Tag color="red">紧急</Tag> : p === 1 ? <Tag color="orange">重要</Tag> : <Tag>普通</Tag> },
    { title: '状态', dataIndex: 'status', render: (s: number) => s === 1 ? <Tag color="green">已发布</Tag> : <Tag>草稿</Tag> },
    { title: '发布时间', dataIndex: 'published_at' },
    {
      title: '操作', key: 'action',
      render: (_: any, r: any) => (
        <Space>
          <Button type="link" icon={<EditOutlined />} onClick={() => { setEditing(r); form.setFieldsValue(r); setModalOpen(true); }}>编辑</Button>
          {r.status !== 1 && (
            <Button type="link" icon={<SendOutlined />} onClick={async () => { await operationApi.pushAnnouncement(r.id); message.success('已推送'); fetchData(); }}>推送</Button>
          )}
          <Popconfirm title="确认删除？" onConfirm={async () => { await operationApi.deleteAnnouncement(r.id); fetchData(); }}>
            <Button type="link" danger>删除</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <Button type="primary" icon={<PlusOutlined />} style={{ marginBottom: 16 }}
        onClick={() => { setEditing(null); form.resetFields(); setModalOpen(true); }}>新增公告</Button>
      <Table columns={columns} dataSource={data} rowKey="id" loading={loading} />

      <Modal title={editing ? '编辑公告' : '新增公告'} open={modalOpen}
        onCancel={() => { setModalOpen(false); setEditing(null); }} onOk={() => form.submit()} width={600}>
        <Form form={form} layout="vertical" onFinish={handleSave}>
          <Form.Item name="title" label="标题" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="content" label="内容" rules={[{ required: true }]}><Input.TextArea rows={5} /></Form.Item>
          <Form.Item name="priority" label="优先级" initialValue={0}>
            <Select options={[{ label: '普通', value: 0 }, { label: '重要', value: 1 }, { label: '紧急', value: 2 }]} />
          </Form.Item>
          <Form.Item name="status" label="状态" initialValue={1}>
            <Select options={[{ label: '草稿', value: 0 }, { label: '发布', value: 1 }]} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
