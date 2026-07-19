import { Instagram, Mail, Phone, Facebook, Twitter } from 'lucide-react';

const NAV = [
  { label: 'About', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Commission', href: '#commission' },
];

export default function Footer() {
  return (
    <footer
      id="contact"
      className="relative"
      style={{
        background: '#040302',
        borderTop: '1px solid rgba(196,127,24,0.2)',
      }}
    >
      {/* Top section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-12">
          {/* Brand */}
          <div>
            <h2
              className="font-cinzel-deco text-3xl font-bold mb-1"
              style={{
                background: 'linear-gradient(135deg, #e09c28, #f2d48e)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Karan Acharya
            </h2>
            <p className="font-raleway text-xs text-[#8b7050] tracking-[0.25em] uppercase mb-5">
              Mythological &amp; Devotional Artist
            </p>
            <p className="font-raleway font-light text-[#8b7050] text-sm leading-relaxed mb-6 max-w-xs">
              Breathing the divine into canvas and stone — one sacred brushstroke at a time.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://www.instagram.com/karanacharya.kk"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center text-[#c47f18] hover:text-[#e09c28] border border-[#c47f18]/30 hover:border-[#c47f18] transition-all"
                aria-label="Instagram"
              >
                <Instagram size={16} />
              </a>
              <a
                href="https://www.facebook.com/krishna.acharya.865156/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center text-[#c47f18] hover:text-[#e09c28] border border-[#c47f18]/30 hover:border-[#c47f18] transition-all"
                aria-label="Facebook"
              >
                <Facebook size={16} />
              </a>
              <a
                href="https://x.com/karanacharya7"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center text-[#c47f18] hover:text-[#e09c28] border border-[#c47f18]/30 hover:border-[#c47f18] transition-all"
                aria-label="X (Twitter)"
              >
                <Twitter size={16} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-cinzel text-xs tracking-[0.3em] uppercase text-[#c47f18] mb-5">Navigate</h3>
            <ul className="space-y-3">
              {NAV.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="font-raleway text-sm text-[#8b7050] hover:text-[#c0a888] transition-colors flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#c47f18]/40" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-cinzel text-xs tracking-[0.3em] uppercase text-[#c47f18] mb-5">Get in Touch</h3>
            <div className="space-y-4">
              <a
                href="mailto:karanacharya.kk@gmail.com"
                className="flex items-start gap-3 group"
              >
                <Mail size={15} className="text-[#c47f18] mt-0.5 flex-shrink-0" />
                <span className="font-raleway text-sm text-[#8b7050] group-hover:text-[#c0a888] transition-colors">
                  karanacharya.kk@gmail.com
                </span>
              </a>
              <a
                href="tel:+919538720907"
                className="flex items-start gap-3 group"
              >
                <Phone size={15} className="text-[#c47f18] mt-0.5 flex-shrink-0" />
                <span className="font-raleway text-sm text-[#8b7050] group-hover:text-[#c0a888] transition-colors">
                  +91 95387 20907
                </span>
              </a>
            </div>

            <div className="mt-8">
              <h4 className="font-cinzel text-xs tracking-[0.2em] uppercase text-[#c47f18] mb-4">Services</h4>
              <div className="flex flex-wrap gap-2">
                {['Canvas', 'Murals', 'Workshops', 'Commissions'].map((s) => (
                  <span
                    key={s}
                    className="px-3 py-1 font-raleway text-xs text-[#8b7050] border border-[#c47f18]/15"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="px-4 sm:px-6 lg:px-10 py-4 sm:py-5"
        style={{ borderTop: '1px solid rgba(196,127,24,0.1)' }}
      >
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-3">
          <p className="font-raleway text-xs text-[#4a3420]">
            &copy; {new Date().getFullYear()} Karan Acharya. All rights reserved.
          </p>
          <p className="font-raleway text-xs text-[#4a3420]">
            Crafted with devotion.
          </p>
        </div>
      </div>
    </footer>
  );
}
