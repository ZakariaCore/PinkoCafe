import Navbar from './components/Navbar';
import Home from './pages/Home';
import Coffee from './pages/Coffee';
import Juices from './pages/Juices';
import Pastries from './pages/Pastries';
import NotFound from './pages/NotFound';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

export default function App() {
  return (
    <div style={{ background: 'var(--foam)' }}>
      <BrowserRouter>
        <Navbar />
        <div style={{ paddingTop: '80px' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/coffee" element={<Coffee />} />
            <Route path="/juices" element={<Juices />} />
            <Route path="/pastries" element={<Pastries />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </BrowserRouter>
    </div>
  );
}
