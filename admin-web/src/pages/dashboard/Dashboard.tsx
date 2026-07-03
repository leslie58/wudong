import { useEffect, useState } from 'react';
import { Row, Col, Card, Statistic, Spin } from 'antd';
import { UserOutlined, ShoppingCartOutlined, DollarOutlined, RiseOutlined } from '@ant-design/icons';
import ReactEChartsCore from 'echarts-for-react/lib/core';
import * as echarts from 'echarts/core';
import { LineChart, BarChart, PieChart } from 'echarts/charts';
import { GridComponent, TooltipComponent, TitleComponent, LegendComponent } from 'echarts/components';
import { CanvasRenderer } from 'echarts/renderers';
import { dashboardApi } from '../../services/auth';

echarts.use([LineChart, BarChart, PieChart, GridComponent, TooltipComponent, TitleComponent, LegendComponent, CanvasRenderer]);

export default function Dashboard() {
  const [overview, setOverview] = useState<any>(null);
  const [ordersTrend, setOrdersTrend] = useState<any[]>([]);
  const [usersTrend, setUsersTrend] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      dashboardApi.overview(),
      dashboardApi.ordersTrend(7),
      dashboardApi.usersTrend(7),
    ]).then(([o, ot, ut]: any[]) => {
      if (o?.data) setOverview(o.data);
      if (ot?.data) setOrdersTrend(ot.data);
      if (ut?.data) setUsersTrend(ut.data);
    }).finally(() => setLoading(false));
  }, []);

  if (loading) return <Spin size="large" style={{ display: 'block', margin: '200px auto' }} />;

  const today = overview?.today || {};
  const growth = overview?.growth || {};

  const statCards = [
    { title: '今日DAU', value: today.dau, icon: <UserOutlined />, color: '#1890ff', growth: growth.dau },
    { title: '今日新增用户', value: today.newUsers, icon: <RiseOutlined />, color: '#52c41a', growth: growth.newUsers },
    { title: '今日订单数', value: today.orders, icon: <ShoppingCartOutlined />, color: '#fa8c16', growth: growth.orders },
    { title: '今日GMV(元)', value: `¥${(today.gmv || 0).toLocaleString()}`, icon: <DollarOutlined />, color: '#eb2f96', growth: growth.gmv },
  ];

  return (
    <div>
      <h2 style={{ marginBottom: 24 }}>平台数据总览</h2>
      <Row gutter={[16, 16]}>
        {statCards.map((card, i) => (
          <Col xs={24} sm={12} lg={6} key={i}>
            <Card hoverable className="stat-card">
              <div className="stat-label">{card.title}</div>
              <div className="stat-value" style={{ color: card.color }}>{card.value}</div>
              {card.growth !== undefined && (
                <div style={{ fontSize: 12, color: card.growth >= 0 ? '#52c41a' : '#ff4d4f' }}>
                  较昨日 {card.growth >= 0 ? '+' : ''}{card.growth}%
                </div>
              )}
            </Card>
          </Col>
        ))}
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
        <Col xs={24} lg={12}>
          <Card title="订单趋势（近7天）">
            <ReactEChartsCore
              echarts={echarts}
              option={{
                tooltip: { trigger: 'axis' },
                xAxis: { type: 'category', data: ordersTrend.map((d: any) => d.date.slice(5)) },
                yAxis: { type: 'value' },
                series: [{ name: '订单数', type: 'line', data: ordersTrend.map((d: any) => d.count), smooth: true, itemStyle: { color: '#1890ff' } }],
              }}
              style={{ height: 300 }}
            />
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title="用户增长（近7天）">
            <ReactEChartsCore
              echarts={echarts}
              option={{
                tooltip: { trigger: 'axis' },
                xAxis: { type: 'category', data: usersTrend.map((d: any) => d.date.slice(5)) },
                yAxis: { type: 'value' },
                series: [
                  { name: '新增用户', type: 'bar', data: usersTrend.map((d: any) => d.newUsers), itemStyle: { color: '#52c41a' } },
                  { name: '活跃用户', type: 'line', data: usersTrend.map((d: any) => d.activeUsers), itemStyle: { color: '#fa8c16' } },
                ],
              }}
              style={{ height: 300 }}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
}
