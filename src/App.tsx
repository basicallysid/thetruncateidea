import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { HelmetProvider, Helmet } from 'react-helmet-async';
import Lenis from 'lenis';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import CursorGlow from './components/ui/CursorGlow';
import ScrollProgress from './components/ui/ScrollProgress';
import Home from './pages/Home';
import Demo from './pages/Demo';
import Contact from './pages/Contact';
import Capabilities from './pages/Capabilities';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';

const schema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'OutreachOS',
  url: 'https://outreachos.com',
  description: 'AI-powered outbound sales service that finds prospects, writes personalized outreach, and books meetings on your calendar.',
  offers: { '@type': 'Service', name: 'Managed AI Outbound Service', description: 'Done-for-you AI outbound sales. We manage the entire pipeline — you just close.' },
};

const lenisRef = { current: null as Lenis | null };

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname]);
  return null;
}

export default function App() {
  useEffect(() => {
    const isMobile = window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: isMobile ? 0.8 : 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      wheelMultiplier: isMobile ? 0.8 : 1.1,
      touchMultiplier: isMobile ? 0.8 : 1,
    });
    lenisRef.current = lenis;
    let rafId: number;
    const raf = (time: number) => { lenis.raf(time); rafId = requestAnimationFrame(raf); };
    rafId = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(rafId); lenisRef.current = null; };
  }, []);

  return (
    <HelmetProvider>
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>
      <Router>
        <ScrollToTop />
        <CursorGlow />
        <ScrollProgress />
        <div className="min-h-screen flex flex-col font-sans bg-earth-cream text-earth-deep selection:bg-walnut selection:text-earth-cream">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/demo" element={<Demo />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/capabilities" element={<Capabilities />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/terms" element={<Terms />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </HelmetProvider>
  );
}
