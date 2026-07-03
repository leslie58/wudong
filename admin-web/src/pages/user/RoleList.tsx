import { useEffect, useState } from 'react';
import { Table, Button, Modal, Form, Input, Select, Space, Tag, Popconfirm, message } from 'antd';
import { PlusOutlined, EditOutlined } from '@ant-design/icons';
import { userApi } from '../../services/auth';

const PERMISSION_GROUPS = [
  { group: '用户管理', perms: ['user:read', 'user:write'] },
  { group: '商家管理', perms: ['merchant:read', 'merchant:write'] },
  { group: '入驻审核', perms: ['settlement:read', 'settlement:approve'] },
  { group: '数据看板', perms: ['dashboard:read'] },
  { group: '首页运营', perms: ['ops:read', 'ops:write'] },
  { group: '消息中心', perms: ['message:read', 'message:write'] },
  { group: '财务结算', perms: ['finance:read', 'finance:write'] },
  { group: '全局订单', perms: ['order:read', 'order:write'] },
  { group: '系统设置', perms: ['system:read', 'system:write'] },
  { group: '操作日志', perms: ['log:read'] },
];

export default function RoleList() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [form] = Form.useForm();

  const fetchData = async () => {
    setLoading(true);
    try {
      const res: any = await userApi.getRoles();
      if (res?.data) setData(res.data);
    } catch { } finally { setLoading(false); }
  };

  useEffect(() => { fetchData(); }, []);

  const handleSave = async (values: any) => {
    try {
      if (editing) {
        await userApi.updateRole(editing.id, values);
        message.success('更新成功');
      } else {
        await userApi.createRole(values);
        message.success('创建成功');
      }
      setModalOpen(false); form.resetFields(); setEditing(null); fetchData();
    } catch { }
  };

  const handleEdit = (role: any) => {
    setEditing(role);
    form.setFieldsValue(role);
    setModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    await userApi.deleteRole(id);
    message.success('删除成功');
    fetchData();
  };

  const columns = [
    { title: '角色名', dataIndex: 'name', key: 'name' },
    { title: '编码', dataIndex: 'code', key: 'code' },
    {
      title: '权限', dataIndex: 'permissions', key: 'permissions',
      render: (perms: string[]) => perms?.length > 0
        ? <Space wrap>{perms.map(p => <Tag key={p}>{p}</Tag>)}</Space>
        : <span style={{ color: '#999' }}>无权限</span>,
    },
    { title: '描述', dataIndex: 'description', key: 'description' },
    {
      title: '操作', key: 'action',
      render: (_: any, r: any) => (
        <Space>
          <Button type="link" icon={<EditOutlined />} onClick={() => handleEdit(r)}
            disabled={r.is_system === 1}>编辑</Button>
          <Popconfirm title="确认删除？" onConfirm={() => handleDelete(r.id)}>
            <Button type="link" danger disabled={r.is_system === 1}>删除</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <Button type="primary" icon={<PlusOutlined />} style={{ marginBottom: 16 }}
        onClick={() => { setEditing(null); form.resetFields(); setModalOpen(true); }}>
        新增角色
      </Button>
      <Table columns={columns} dataSource={data} rowKey="id" loading={loading} />

      <Modal title={editing ? '编辑角色' : '新增角色'} open={modalOpen}
        onCancel={() => { setModalOpen(false); setEditing(null); }} width={700}
        onOk={() => form.submit()}>
        <Form form={form} layout="vertical" onFinish={handleSave} initialValues={{ permissions: [] }}>
          <Form.Item name="name" label="角色名" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="code" label="编码" rules={[{ required: true }]}><Input disabled={!!editing} /></Form.Item>
          <Form.Item name="description" label="描述"><Input.TextArea rows={2} /></Form.Item>
          <Form.Item name="permissions" label="权限">
            <Select mode="multiple" placeholder="选择权限">
              {PERMISSION_GROUPS.map(g => (
                <Select.OptGroup key={g.group} label={g.group}>
                  {g.perms.map(p => <Select.Option key={p} value={p}>{p}</Select.Option>)}
                </Select.OptGroup>
              ))}
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
