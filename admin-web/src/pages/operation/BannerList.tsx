import { useEffect, useState } from 'react';
import { Table, Button, Modal, Form, Input, Select, Space, Tag, Popconfirm, message, Image } from 'antd';
import { PlusOutlined, EditOutlined } from '@ant-design/icons';
import { operationApi } from '../../services/auth';

export default function BannerList() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [form] = Form.useForm();

  const fetchData = async () => {
    setLoading(true);
    try {
      const res: any = await operationApi.getBanners({ page: 1, pageSize: 50 });
      if (res?.data) setData(res.data.list);
    } catch { } finally { setLoading(false); }
  };

  useEffect(() => { fetchData(); }, []);

  const handleSave = async (values: any) => {
    try {
      if (editing) {
        await operationApi.updateBanner(editing.id, values);
      } else {
        await operationApi.createBanner(values);
      }
      message.success(editing ? '更新成功' : '创建成功');
      setModalOpen(false); setEditing(null); form.resetFields(); fetchData();
    } catch { }
  };

  const columns = [
    { title: '标题', dataIndex: 'title', key: 'title' },
    { title: '图片', key: 'image', render: (_: any, r: any) => <Image src={r.image_url} width={80} /> },
    { title: '跳转类型', dataIndex: 'jump_type', key: 'jump_type' },
    { title: '排序', dataIndex: 'sort_order', key: 'sort_order' },
    { title: '状态', dataIndex: 'status', key: 'status', render: (s: number) => s === 1 ? <Tag color="green">上架</Tag> : <Tag color="red">下架</Tag> },
    {
      title: '操作', key: 'action',
      render: (_: any, r: any) => (
        <Space>
          <Button type="link" icon={<EditOutlined />} onClick={() => { setEditing(r); form.setFieldsValue(r); setModalOpen(true); }}>编辑</Button>
          <Popconfirm title="确认删除？" onConfirm={async () => { await operationApi.deleteBanner(r.id); fetchData(); }}>
            <Button type="link" danger>删除</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <Button type="primary" icon={<PlusOutlined />} style={{ marginBottom: 16 }}
        onClick={() => { setEditing(null); form.resetFields(); setModalOpen(true); }}>新增轮播图</Button>
      <Table columns={columns} dataSource={data} rowKey="id" loading={loading} />

      <Modal title={editing ? '编辑轮播图' : '新增轮播图'} open={modalOpen}
        onCancel={() => { setModalOpen(false); setEditing(null); }} onOk={() => form.submit()}>
        <Form form={form} layout="vertical" onFinish={handleSave}>
          <Form.Item name="title" label="标题" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="image_url" label="图片URL" rules={[{ required: true }]}><Input placeholder="https://..." /></Form.Item>
          <Form.Item name="jump_type" label="跳转类型" initialValue="none">
            <Select options={[
              { label: '无跳转', value: 'none' }, { label: '商品', value: 'product' }, { label: '餐厅', value: 'restaurant' },
              { label: '民宿', value: 'room' }, { label: '路线', value: 'route' }, { label: '文章', value: 'article' }, { label: 'URL', value: 'url' },
            ]} />
          </Form.Item>
          <Form.Item name="jump_target" label="跳转目标"><Input /></Form.Item>
          <Form.Item name="sort_order" label="排序" initialValue={0}><Input type="number" /></Form.Item>
          <Form.Item name="position" label="展示位置" initialValue="both">
            <Select options={[{ label: '全部', value: 'both' }, { label: '小程序', value: 'miniprogram' }, { label: 'PC网页', value: 'pc_web' }]} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
