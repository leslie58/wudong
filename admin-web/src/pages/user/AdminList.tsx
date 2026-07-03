import { useEffect, useState } from 'react';
import { Table, Button, Modal, Form, Input, Select, Space, Tag, Popconfirm, message } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { userApi } from '../../services/auth';

export default function AdminList() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [roles, setRoles] = useState<any[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [form] = Form.useForm();
  const [pagination, setPagination] = useState({ current: 1, pageSize: 20, total: 0 });

  const fetchData = async (page = 1) => {
    setLoading(true);
    try {
      const res: any = await userApi.getAdmins({ page, pageSize: 20 });
      if (res?.data) {
        setData(res.data.list);
        setPagination(p => ({ ...p, current: page, total: res.data.total }));
      }
    } catch { } finally { setLoading(false); }
  };

  const fetchRoles = async () => {
    const res: any = await userApi.getRoles();
    if (res?.data) setRoles(res.data);
  };

  useEffect(() => { fetchData(); fetchRoles(); }, []);

  const handleCreate = async (values: any) => {
    try {
      const res: any = await userApi.createAdmin(values);
      if (res?.code === 0) { message.success('创建成功'); setModalOpen(false); form.resetFields(); fetchData(); }
    } catch { }
  };

  const handleStatusChange = async (id: number, status: number) => {
    await userApi.updateAdminStatus(id, status);
    message.success(status === 1 ? '已启用' : '已禁用');
    fetchData();
  };

  const columns = [
    { title: '用户名', dataIndex: 'username', key: 'username' },
    { title: '姓名', dataIndex: 'real_name', key: 'real_name' },
    { title: '手机号', dataIndex: 'phone', key: 'phone' },
    {
      title: '角色', key: 'role', render: (_: any, r: any) =>
        r.role ? <Tag color="blue">{r.role.name}</Tag> : '-'
    },
    {
      title: '状态', dataIndex: 'status', key: 'status',
      render: (s: number) => s === 1 ? <Tag color="green">正常</Tag> : <Tag color="red">已禁用</Tag>,
    },
    { title: '最后登录', dataIndex: 'last_login_at', key: 'last_login' },
    {
      title: '操作', key: 'action',
      render: (_: any, r: any) => (
        <Popconfirm title={r.status === 1 ? '确认禁用？' : '确认启用？'}
          onConfirm={() => handleStatusChange(r.id, r.status === 1 ? 0 : 1)}>
          <Button type="link" danger={r.status === 1}>{r.status === 1 ? '禁用' : '启用'}</Button>
        </Popconfirm>
      ),
    },
  ];

  return (
    <div>
      <Space style={{ marginBottom: 16 }}>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => { setModalOpen(true); fetchRoles(); }}>
          新增管理员
        </Button>
      </Space>
      <Table columns={columns} dataSource={data} rowKey="id" loading={loading}
        pagination={pagination} onChange={({ current }) => current && fetchData(current)} />

      <Modal title="新增管理员" open={modalOpen} onCancel={() => setModalOpen(false)} onOk={() => form.submit()}>
        <Form form={form} layout="vertical" onFinish={handleCreate}>
          <Form.Item name="username" label="用户名" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="password" label="密码" rules={[{ required: true, min: 6 }]}><Input.Password /></Form.Item>
          <Form.Item name="real_name" label="姓名" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="phone" label="手机号" rules={[{ required: true, len: 11 }]}><Input /></Form.Item>
          <Form.Item name="role_id" label="角色" rules={[{ required: true }]}>
            <Select options={roles.map((r: any) => ({ label: r.name, value: r.id }))} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
