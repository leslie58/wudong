import { Button, Card, Row, Col } from 'antd';
import { ShopOutlined, CoffeeOutlined, HomeOutlined, CompassOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

const features = [
  { icon: <ShopOutlined style={{ fontSize: 48, color: '#eb2f96' }} />, title: '衣·非遗商品', desc: '苗族银饰、蜡染、刺绣，感受千年匠心' },
  { icon: <CoffeeOutlined style={{ fontSize: 48, color: '#fa8c16' }} />, title: '食·苗家美食', desc: '长桌宴、苗家菜、特色农产品' },
  { icon: <HomeOutlined style={{ fontSize: 48, color: '#52c41a' }} />, title: '住·苗寨民宿', desc: '木楼吊脚楼，枕着苗寨入眠' },
  { icon: <CompassOutlined style={{ fontSize: 48, color: '#1890ff' }} />, title: '行·线路门票', desc: '苗寨一日游/两日游，说走就走' },
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <div>
      {/* Hero */}
      <div style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', padding: '80px 40px', textAlign: 'center', color: '#fff' }}>
        <h1 style={{ fontSize: 48, marginBottom: 16 }}>乌东文旅 · 衣食住行</h1>
        <p style={{ fontSize: 20, marginBottom: 40, opacity: 0.9 }}>一站式探索贵州苗寨 · 发现非遗文化之美</p>
        <Button type="primary" size="large" onClick={() => navigate('/merchant-apply')} style={{ marginRight: 16 }}>
          立即入驻成为商家
        </Button>
        <Button size="large" ghost>了解更多</Button>
      </div>

      {/* 特色 */}
      <div style={{ maxWidth: 1200, margin: '60px auto', padding: '0 24px' }}>
        <h2 style={{ textAlign: 'center', marginBottom: 40 }}>平台服务</h2>
        <Row gutter={[24, 24]}>
          {features.map(f => (
            <Col xs={24} sm={12} lg={6} key={f.title}>
              <Card hoverable style={{ textAlign: 'center', padding: 24 }}>
                <div style={{ marginBottom: 16 }}>{f.icon}</div>
                <h3>{f.title}</h3>
                <p style={{ color: '#666' }}>{f.desc}</p>
              </Card>
            </Col>
          ))}
        </Row>
      </div>

      {/* 入驻 CTA */}
      <div style={{ background: '#f5f5f5', padding: '60px 40px', textAlign: 'center' }}>
        <h2 style={{ marginBottom: 16 }}>加入乌东文旅平台</h2>
        <p style={{ marginBottom: 24, color: '#666' }}>无论是非遗手工艺人、苗家餐厅、民宿老板还是景区运营方，都欢迎入驻</p>
        <Button type="primary" size="large" onClick={() => navigate('/merchant-apply')}>立即申请入驻</Button>
      </div>
    </div>
  );
}
