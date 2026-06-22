import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
        <a
          href="#home"
          className="font-cinzel text-lg lg:text-xl tracking-[0.2em] text-[#c47f18] hover:text-[#e09c28] transition-colors duration-300"
        >
          KARAN ACHARYA
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="font-raleway text-xs tracking-[0.18em] uppercase text-[#c0a888] hover:text-[#e09c28] transition-colors duration-300"
            >
              {label}
            </a>
          ))}
          <a
            href="#commission"
            className="px-5 py-2.5 border border-[#c47f18] text-[#c47f18] font-raleway text-xs tracking-[0.18em] uppercase hover:bg-[#c47f18] hover:text-[#080604] transition-all duration-300 clip-corner"
          >
            Commission
          </a>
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
          {NAV_LINKS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="block py-3 font-raleway text-xs tracking-[0.18em] uppercase text-[#c0a888] hover:text-[#e09c28] border-b border-[#c47f18]/10 transition-colors"
            >
              {label}
            </a>
          ))}
          <a
            href="#commission"
            onClick={() => setMenuOpen(false)}
            className="mt-4 block text-center py-3 border border-[#c47f18] text-[#c47f18] font-raleway text-xs tracking-[0.18em] uppercase hover:bg-[#c47f18] hover:text-[#080604] transition-all duration-300"
          >
            Commission Art
          </a>
        </div>
      </div>
    </nav>
  );
}
