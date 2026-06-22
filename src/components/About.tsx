import { useEffect, useRef } from 'react';
import { Instagram, ExternalLink } from 'lucide-react';

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 150);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #080604 0%, #0d0a06 50%, #080604 100%)' }}
    >
      {/* Background accent */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url(/hero_img.jpg)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#080604]/90 via-transparent to-[#080604]/90" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-16">
          <span className="font-raleway text-xs text-[#c47f18] tracking-[0.35em] uppercase">About the Artist</span>
          <span className="flex-1 h-px bg-gradient-to-r from-[#c47f18]/40 to-transparent" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image side */}
          <div className="reveal relative">
            {/* Decorative frame */}
            <div
              className="absolute -top-4 -left-4 right-8 bottom-8 border border-[#c47f18]/25"
              style={{ zIndex: 0 }}
            />
            <div className="relative z-10 overflow-hidden" style={{ aspectRatio: '3/4' }}>
              <img
                src="/hero_img.jpg"
                alt="Karan Acharya — Artist at work"
                className="w-full h-full object-cover"
                style={{ filter: 'sepia(15%) contrast(1.05)' }}
              />
              {/* Gradient overlay on image */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#080604]/60 via-transparent to-transparent" />
            </div>
            {/* Floating badge */}
            <div
              className="absolute bottom-6 right-0 px-6 py-4 text-center z-20"
              style={{ background: 'rgba(8,6,4,0.92)', border: '1px solid rgba(196,127,24,0.4)' }}
            >
              <div className="font-cinzel text-2xl font-bold text-[#e09c28]">670K+</div>
              <div className="font-raleway text-xs text-[#8b7050] tracking-widest uppercase mt-1">
                Instagram Followers
              </div>
            </div>
          </div>

          {/* Text side */}
          <div>
            <h2 className="reveal font-cinzel text-4xl lg:text-5xl font-bold text-[#f5ead8] mb-2 leading-tight">
              Kiran Kumar
            </h2>
            <h3
              className="reveal font-cinzel text-2xl lg:text-3xl mb-6"
              style={{
                background: 'linear-gradient(135deg, #e09c28, #f2d48e, #c47f18)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Karan Acharya
            </h3>

            <div className="divider-gold reveal mb-8" />

            <p className="reveal font-raleway font-light text-[#c0a888] leading-relaxed mb-5 text-base">
              A visionary mythological and devotional artist whose work transcends canvas — Karan Acharya
              breathes life into the timeless epics of Hindu tradition. With a mastery of color, light, and
              sacred symbolism, each piece is a journey into the divine.
            </p>
            <p className="reveal font-raleway font-light text-[#c0a888] leading-relaxed mb-5 text-base">
              From intimate canvas paintings that grace private collections to sweeping temple murals that
              awe thousands of devotees, Karan's art speaks in the language of devotion. His workshops
              nurture the next generation of spiritual artists across India.
            </p>
            <p className="reveal font-raleway font-light text-[#c0a888] leading-relaxed mb-8 text-base">
              With over 1,656 artworks documented and a community of 670,000 followers, Karan Acharya
              has established himself as one of India's most beloved mythological artists — sought by
              temples, collectors, and brands alike.
            </p>

            {/* Tags */}
            <div className="reveal flex flex-wrap gap-2 mb-8">
              {['Canvas Paintings', 'Temple Murals', 'Krishna Art', 'Ramayana', 'Workshops', 'Commissions'].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 font-raleway text-xs tracking-wider text-[#c47f18] border border-[#c47f18]/30"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Social links */}
            <div className="reveal flex gap-4">
              <a
                href="https://www.instagram.com/karanacharya.kk"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3 font-raleway text-xs tracking-widest uppercase text-[#c47f18] border border-[#c47f18]/40 hover:bg-[#c47f18]/10 hover:border-[#c47f18] transition-all duration-300"
              >
                <Instagram size={14} />
                @karanacharya.kk
              </a>
              <a
                href="#commission"
                className="flex items-center gap-2 px-5 py-3 font-raleway text-xs tracking-widest uppercase text-[#080604] transition-all duration-300 hover:scale-105"
                style={{ background: 'linear-gradient(135deg, #e09c28, #c47f18)' }}
              >
                <ExternalLink size={14} />
                Work With Me
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
