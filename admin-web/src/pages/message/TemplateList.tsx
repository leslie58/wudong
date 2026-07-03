import { useEffect, useState } from 'react';
import { Table, Button, Modal, Form, Input, Select, Space, Tag, Popconfirm, message } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { messageApi } from '../../services/auth';

export default function TemplateList() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [form] = Form.useForm();

  const fetchData = async () => {
    setLoading(true);
    try { const res: any = await messageApi.getTemplates({ page: 1, pageSize: 50 }); if (res?.data) setData(res.data.list); } catch { } finally { setLoading(false); }
  };
  useEffect(() => { fetchData(); }, []);

  const handleSave = async (values: any) => {
    try {
      if (editing) values.id = editing.id;
      await messageApi.saveTemplate(values);
      message.success(editing ? '更新成功' : '创建成功');
      setModalOpen(false); setEditing(null); form.resetFields(); fetchData();
    } catch { }
  };

  const columns = [
    { title: '模板编码', dataIndex: 'code' },
    { title: '模板名称', dataIndex: 'name' },
    { title: '渠道', dataIndex: 'channel', render: (c: string) => <Tag>{c}</Tag> },
    { title: '状态', dataIndex: 'status', render: (s: number) => s === 1 ? <Tag color="green">启用</Tag> : <Tag color="red">禁用</Tag> },
    {
      title: '操作', key: 'action',
      render: (_: any, r: any) => (
        <Space>
          <Button type="link" onClick={() => { setEditing(r); form.setFieldsValue(r); setModalOpen(true); }}>编辑</Button>
          <Popconfirm title="确认删除？" onConfirm={async () => { await messageApi.deleteTemplate(r.id); fetchData(); }}>
            <Button type="link" danger>删除</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <Button type="primary" icon={<PlusOutlined />} style={{ marginBottom: 16 }}
        onClick={() => { setEditing(null); form.resetFields(); setModalOpen(true); }}>新增模板</Button>
      <Table columns={columns} dataSource={data} rowKey="id" loading={loading} />
      <Modal title={editing ? '编辑模板' : '新增模板'} open={modalOpen}
        onCancel={() => { setModalOpen(false); setEditing(null); }} onOk={() => form.submit()}>
        <Form form={form} layout="vertical" onFinish={handleSave}>
          <Form.Item name="code" label="编码" rules={[{ required: true }]}><Input disabled={!!editing} /></Form.Item>
          <Form.Item name="name" label="名称" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="channel" label="渠道" initialValue="in_app">
            <Select options={[{ label: '站内', value: 'in_app' }, { label: '短信', value: 'sms' }, { label: '微信订阅', value: 'wechat_subscribe' }]} />
          </Form.Item>
          <Form.Item name="content_template" label="内容模板" rules={[{ required: true }]}
            help="支持 {{var}} 占位符">
            <Input.TextArea rows={4} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
