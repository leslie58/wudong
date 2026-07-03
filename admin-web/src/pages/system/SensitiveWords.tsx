import { useEffect, useState } from 'react';
import { Table, Button, Input, Space, Tag, Popconfirm, message, Modal } from 'antd';
import { PlusOutlined, ImportOutlined } from '@ant-design/icons';
import { systemApi } from '../../services/auth';

export default function SensitiveWords() {
  const [data, setData] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [newWord, setNewWord] = useState('');
  const [importModalOpen, setImportModalOpen] = useState(false);
  const [importText, setImportText] = useState('');
  const [pagination, setPagination] = useState({ current: 1, pageSize: 50, total: 0 });

  const fetchData = async (page = 1) => {
    setLoading(true);
    try {
      const res: any = await systemApi.getSensitiveWords({ page, pageSize: 50 });
      if (res?.data) { setData(res.data.list); setPagination(p => ({ ...p, current: page, total: res.data.total })); }
    } catch { } finally { setLoading(false); }
  };
  useEffect(() => { fetchData(); }, []);

  const handleAdd = async () => {
    if (!newWord.trim()) return;
    await systemApi.addSensitiveWord(newWord.trim());
    message.success('添加成功'); setNewWord(''); fetchData();
  };

  const handleDelete = async (word: string) => {
    await systemApi.deleteSensitiveWord(word);
    message.success('删除成功'); fetchData();
  };

  const handleImport = async () => {
    const words = importText.split(/[\n,，]+/).map(w => w.trim()).filter(Boolean);
    if (words.length === 0) return;
    const res: any = await systemApi.importSensitiveWords(words);
    message.success(res?.message || '导入成功');
    setImportModalOpen(false); setImportText(''); fetchData();
  };

  const columns = [
    { title: '敏感词', dataIndex: 'word', key: 'word', render: (w: string) => typeof w === 'string' ? w : JSON.stringify(w) },
    {
      title: '操作', key: 'action',
      render: (_: any, r: string) => (
        <Popconfirm title="确认删除？" onConfirm={() => handleDelete(r)}>
          <Button type="link" danger>删除</Button>
        </Popconfirm>
      ),
    },
  ];

  const dataSource = data.map((w, i) => ({ word: w, key: i }));

  return (
    <div>
      <h2 style={{ marginBottom: 16 }}>敏感词库管理</h2>
      <Space style={{ marginBottom: 16 }}>
        <Input placeholder="输入敏感词" value={newWord} onChange={e => setNewWord(e.target.value)} style={{ width: 200 }}
          onPressEnter={handleAdd} />
        <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>添加</Button>
        <Button icon={<ImportOutlined />} onClick={() => setImportModalOpen(true)}>批量导入</Button>
      </Space>
      <Table columns={columns} dataSource={dataSource} loading={loading}
        pagination={pagination} onChange={({ current }) => current && fetchData(current)} />

      <Modal title="批量导入敏感词" open={importModalOpen} onCancel={() => setImportModalOpen(false)} onOk={handleImport}>
        <Input.TextArea rows={6} placeholder="每行一个词，或用逗号分隔" value={importText} onChange={e => setImportText(e.target.value)} />
      </Modal>
    </div>
  );
}
