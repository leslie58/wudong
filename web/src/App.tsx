import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import MerchantApply from './pages/MerchantApply';
import About from './pages/About';

export default function App() {
  return (
    <div>
      <header style={{ background: '#fff', padding: '16px 40px', borderBottom: '1px solid #f0f0f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, zIndex: 100 }}>
        <h1 style={{ margin: 0, fontSize: 24, color: '#1677ff' }}>
          <a href="/" style={{ color: 'inherit', textDecoration: 'none' }}>🏔️ 乌东文旅</a>
        </h1>
        <nav style={{ display: 'flex', gap: 24 }}>
          <a href="/">首页</a>
          <a href="/merchant-apply">商家入驻</a>
          <a href="/about">关于我们</a>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/merchant-apply" element={<MerchantApply />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
      <footer style={{ background: '#001529', color: '#fff', padding: '40px', textAlign: 'center', marginTop: 40 }}>
        <p>乌东文旅"衣食住行"综合服务平台 © 2026</p>
        <p>发现苗寨之美 · 体验非遗文化</p>
      </footer>
    </div>
  );
}
