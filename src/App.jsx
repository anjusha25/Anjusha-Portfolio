import { useCallback, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import { useLenis } from './hooks/useLenis';
import { NoiseOverlay } from './components/common/NoiseOverlay';
import { CustomCursor } from './components/common/CustomCursor';
import { Preloader } from './components/common/Preloader';
import { Navbar } from './components/layout/Navbar';
import { MobileMenu } from './components/layout/MobileMenu';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';

function AnimatedAppContent() {
  const location = useLocation();
  const [loaded, setLoaded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useLenis(loaded && !menuOpen);

  const handleLoaded = useCallback(() => {
    setLoaded(true);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#050505] text-[#F5F5F7]">
      <NoiseOverlay />
      <CustomCursor />
      <Preloader onComplete={handleLoaded} />

      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<HomePage ready={loaded} />} />
          <Route path="/project/:id" element={<ProjectDetailPage />} />
          <Route path="*" element={<HomePage ready={loaded} />} />
        </Routes>
      </AnimatePresence>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AnimatedAppContent />
    </BrowserRouter>
  );
}
