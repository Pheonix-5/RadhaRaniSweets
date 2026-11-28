import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Heritage from './pages/Heritage';
import Mithai from './pages/Mithai';
import Namkeen from './pages/Namkeen';
import Bakery from './pages/Bakery';
import Cafe from './pages/Cafe';
import Gifting from './pages/Gifting';
import Catering from './pages/Catering';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <div style={{ margin: 0, padding: 0, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <ScrollToTop />
      <Navbar />
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/heritage" element={<Heritage />} />
          <Route path="/mithai" element={<Mithai />} />
          <Route path="/namkeen" element={<Namkeen />} />
          <Route path="/bakery" element={<Bakery />} />
          <Route path="/cafe" element={<Cafe />} />
          <Route path="/gifting" element={<Gifting />} />
          <Route path="/catering" element={<Catering />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
