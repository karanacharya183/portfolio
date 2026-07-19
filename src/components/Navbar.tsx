import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const ANCHOR_LINKS = [
  { label: 'About', hash: '#about' },
  { label: 'Services', hash: '#services' },
  { label: 'Process', hash: '#process' },
  { label: 'Contact', hash: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleAnchorClick = (hash: string) => {
    setMenuOpen(false);
    if (isHome) {
      const el = document.querySelector(hash);
      el?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/' + hash);
    }
  };

  const handleLogoClick = () => {
    setMenuOpen(false);
    if (isHome) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/');
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#080604]/96 backdrop-blur-md border-b border-[#c47f18]/20 shadow-xl shadow-black/60'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-4 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={handleLogoClick}
          className="font-cinzel text-lg lg:text-xl tracking-[0.2em] text-[#c47f18] hover:text-[#e09c28] transition-colors duration-300 bg-transparent border-none cursor-pointer"
        >
          KARAN ACHARYA
        </button>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {ANCHOR_LINKS.map(({ label, hash }) => (
            <button
              key={label}
              onClick={() => handleAnchorClick(hash)}
              className="font-raleway text-xs tracking-[0.18em] uppercase text-[#c0a888] hover:text-[#e09c28] transition-colors duration-300 bg-transparent border-none cursor-pointer"
            >
              {label}
            </button>
          ))}
          <Link
            to="/gallery"
            className="font-raleway text-xs tracking-[0.18em] uppercase text-[#c0a888] hover:text-[#e09c28] transition-colors duration-300"
          >
            Gallery
          </Link>
          <button
            onClick={() => handleAnchorClick('#commission')}
            className="px-5 py-2.5 border border-[#c47f18] text-[#c47f18] font-raleway text-xs tracking-[0.18em] uppercase hover:bg-[#c47f18] hover:text-[#080604] transition-all duration-300 clip-corner bg-transparent cursor-pointer"
          >
            Commission
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-[#c47f18] hover:text-[#e09c28] transition-colors"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-400 ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
        style={{ background: 'rgba(8,6,4,0.98)' }}
      >
        <div className="px-6 pb-6 pt-2 border-t border-[#c47f18]/20">
          {ANCHOR_LINKS.map(({ label, hash }) => (
            <button
              key={label}
              onClick={() => handleAnchorClick(hash)}
              className="block w-full text-left py-3 font-raleway text-xs tracking-[0.18em] uppercase text-[#c0a888] hover:text-[#e09c28] border-b border-[#c47f18]/10 transition-colors bg-transparent border-x-0 border-t-0 cursor-pointer"
            >
              {label}
            </button>
          ))}
          <Link
            to="/gallery"
            onClick={() => setMenuOpen(false)}
            className="block py-3 font-raleway text-xs tracking-[0.18em] uppercase text-[#c0a888] hover:text-[#e09c28] border-b border-[#c47f18]/10 transition-colors"
          >
            Gallery
          </Link>
          <button
            onClick={() => handleAnchorClick('#commission')}
            className="mt-4 block w-full text-center py-3 border border-[#c47f18] text-[#c47f18] font-raleway text-xs tracking-[0.18em] uppercase hover:bg-[#c47f18] hover:text-[#080604] transition-all duration-300 bg-transparent cursor-pointer"
          >
            Commission Art
          </button>
        </div>
      </div>
    </nav>
  );
}
