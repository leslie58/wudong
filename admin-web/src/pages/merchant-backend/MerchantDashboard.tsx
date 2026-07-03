import { Row, Col, Card, Statistic } from 'antd';
import { ShoppingCartOutlined, SendOutlined, DollarOutlined, WarningOutlined } from '@ant-design/icons';

export default function MerchantDashboard() {
  const todayData = { orders: 12, pendingShip: 3, pendingRefund: 1, revenue: 5680.00 };

  return (
    <div>
      <h2 style={{ marginBottom: 24 }}>商家工作台</h2>
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={6}>
          <Card hoverable style={{ textAlign: 'center' }}>
            <ShoppingCartOutlined style={{ fontSize: 32, color: '#1890ff' }} />
            <Statistic title="今日订单" value={todayData.orders} style={{ marginTop: 8 }} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card hoverable style={{ textAlign: 'center' }}>
            <SendOutlined style={{ fontSize: 32, color: '#fa8c16' }} />
            <Statistic title="待发货" value={todayData.pendingShip} style={{ marginTop: 8 }} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card hoverable style={{ textAlign: 'center' }}>
            <WarningOutlined style={{ fontSize: 32, color: '#ff4d4f' }} />
            <Statistic title="待退款" value={todayData.pendingRefund} style={{ marginTop: 8 }} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card hoverable style={{ textAlign: 'center' }}>
            <DollarOutlined style={{ fontSize: 32, color: '#52c41a' }} />
            <Statistic title="今日营业额" value={todayData.revenue} precision={2} prefix="¥" style={{ marginTop: 8 }} />
          </Card>
        </Col>
      </Row>
    </div>
  );
}
