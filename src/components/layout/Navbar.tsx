import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const navLinks = [
  { to: '/demo', label: 'Demo' },
  { to: '/capabilities', label: 'Capabilities' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => { setIsOpen(false); }, [location]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 inset-x-0 z-50"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
          <div className={`
            flex justify-between items-center
            px-5 py-3 rounded-2xl
            transition-all duration-500
            ${scrolled
              ? 'bg-earth-cream/90 backdrop-blur-xl shadow-[0_8px_32px_rgba(34,24,17,0.08)] border border-sand/40'
              : 'bg-earth-cream/60 backdrop-blur-md border border-sand/20'}
          `}>

            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 group" id="nav-logo">
              <div className="w-8 h-8 bg-walnut rounded-xl flex items-center justify-center shadow-sm group-hover:bg-walnut-dark transition-colors duration-200">
                <div className="w-3 h-3 bg-fern rounded-sm" />
              </div>
              <span className="font-bold text-base tracking-tight text-earth-deep">
                TheTruncateIdea
              </span>
            </Link>

            {/* Desktop links */}
            <nav className="hidden md:flex items-center gap-1 bg-sand-light/60 p-1 rounded-xl border border-sand/30">
              {navLinks.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`px-4 py-1.5 text-sm font-semibold rounded-lg transition-all duration-200 ${
                    location.pathname === link.to
                      ? 'bg-white text-earth-deep shadow-sm'
                      : 'text-walnut/70 hover:text-earth-deep hover:bg-white/60'
                  }`}
                  id={`nav-${link.label.toLowerCase().replace(' ', '-')}`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* CTA */}
            <div className="hidden md:block">
              <Link
                to="/demo"
                id="nav-cta"
                className="relative overflow-hidden group bg-fern hover:bg-fern-dark text-white px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 shadow-sm hover:shadow-[0_4px_20px_rgba(90,123,85,0.3)] flex items-center gap-1.5"
              >
                See in action
                <span className="text-fern-light group-hover:translate-x-0.5 transition-transform">→</span>
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-xl hover:bg-sand-light transition-colors text-earth-deep"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-earth-cream/97 backdrop-blur-xl pt-28 px-8 md:hidden flex flex-col"
          >
            <nav className="flex flex-col gap-3 text-center">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                >
                  <Link
                    to={link.to}
                    className="block text-2xl font-bold text-walnut hover:text-fern transition-colors py-3 border-b border-sand/30"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-8"
              >
                <Link
                  to="/demo"
                  className="block bg-fern text-white text-lg font-bold py-4 px-8 rounded-2xl text-center w-full"
                >
                  See in action →
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
