import { Card } from 'antd';

export default function About() {
  return (
    <div style={{ maxWidth: 800, margin: '40px auto', padding: '0 24px' }}>
      <Card title="关于乌东文旅">
        <h3>项目背景</h3>
        <p>乌东村是贵州黔东南苗族侗族自治州特色苗寨，拥有苗族银饰锻造、蜡染刺绣、苗家长桌宴、特色民宿、苗寨梯田与节庆文化等文旅资源。</p>
        <p>乌东文旅"衣食住行"综合服务平台，旨在构建一站式数字化文旅服务平台，覆盖"衣、食、住、行"全业务链路，为游客提供便捷的线上服务体验。</p>

        <h3 style={{ marginTop: 24 }}>业务模块</h3>
        <ul>
          <li><strong>衣</strong> - 非遗商品：苗族银饰、蜡染、刺绣等手工艺品电商</li>
          <li><strong>食</strong> - 餐饮美食：苗家特色餐厅预订 + 农产品特产电商</li>
          <li><strong>住</strong> - 住宿预订：苗寨特色民宿在线搜索与预订</li>
          <li><strong>行</strong> - 线路订票：景区门票 + 苗寨游路线套餐</li>
          <li><strong>社区</strong> - 游客UGC内容（游记/照片/短视频）社区</li>
        </ul>

        <h3 style={{ marginTop: 24 }}>联系方式</h3>
        <p>如有任何问题或合作意向，欢迎联系我们。</p>
        <p>邮箱：contact@wudongtravel.com</p>
        <p>地址：贵州省黔东南州乌东村</p>
      </Card>
    </div>
  );
}
