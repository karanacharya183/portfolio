import { useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  const particlesRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = particlesRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: { x: number; y: number; size: number; speed: number; opacity: number; drift: number }[] = [];
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 0.5,
        speed: Math.random() * 0.4 + 0.1,
        opacity: Math.random() * 0.6 + 0.2,
        drift: (Math.random() - 0.5) * 0.3,
      });
    }

    let animId: number;
    function draw() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(196, 127, 24, ${p.opacity})`;
        ctx.fill();
        p.y -= p.speed;
        p.x += p.drift;
        p.opacity += (Math.random() - 0.5) * 0.02;
        p.opacity = Math.max(0.1, Math.min(0.8, p.opacity));
        if (p.y < -10) {
          p.y = canvas.height + 10;
          p.x = Math.random() * canvas.width;
        }
      });
      animId = requestAnimationFrame(draw);
    }
    draw();

    const onResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: '#080604' }}
    >
      {/* Base background layers */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 80% 60% at 50% 40%, rgba(120, 60, 10, 0.35) 0%, transparent 70%),
            radial-gradient(ellipse 50% 40% at 30% 70%, rgba(160, 40, 10, 0.15) 0%, transparent 60%),
            radial-gradient(ellipse 50% 40% at 70% 20%, rgba(196, 127, 24, 0.1) 0%, transparent 60%),
            #080604
          `,
        }}
      />

      {/* Painting texture overlay */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url(https://images.pexels.com/photos/1194420/pexels-photo-1194420.jpeg?auto=compress&cs=tinysrgb&w=1920)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          mixBlendMode: 'overlay',
        }}
      />

      {/* Dark overlay on image */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#080604]/60 via-[#080604]/40 to-[#080604]/90" />

      {/* Floating particles canvas */}
      <canvas
        ref={particlesRef}
        className="absolute inset-0 pointer-events-none"
        style={{ opacity: 0.7 }}
      />

      {/* Decorative corner ornaments */}
      <div className="absolute top-20 left-4 sm:left-8 w-12 h-12 sm:w-24 sm:h-24 border-l-2 border-t-2 border-[#c47f18]/30" />
      <div className="absolute top-20 right-4 sm:right-8 w-12 h-12 sm:w-24 sm:h-24 border-r-2 border-t-2 border-[#c47f18]/30" />
      <div className="absolute bottom-16 left-4 sm:left-8 w-12 h-12 sm:w-24 sm:h-24 border-l-2 border-b-2 border-[#c47f18]/30" />
      <div className="absolute bottom-16 right-4 sm:right-8 w-12 h-12 sm:w-24 sm:h-24 border-r-2 border-b-2 border-[#c47f18]/30" />

      {/* Main content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto">
        {/* Eyebrow */}
        <div className="flex items-center justify-center gap-3 sm:gap-4 mb-4 sm:mb-6">
          <span className="w-8 sm:w-12 h-px bg-[#c47f18]/60" />
          <span className="font-raleway text-[#c47f18] text-[10px] sm:text-xs tracking-[0.25em] sm:tracking-[0.35em] uppercase">
            Mythological &amp; Devotional Artist
          </span>
          <span className="w-8 sm:w-12 h-px bg-[#c47f18]/60" />
        </div>

        {/* Name */}
        <h1
          className="font-cinzel-deco text-4xl sm:text-7xl lg:text-8xl xl:text-9xl font-bold leading-none mb-2"
          style={{
            color: '#f5ead8',
            textShadow: '0 0 60px rgba(196, 127, 24, 0.4), 0 4px 8px rgba(0,0,0,0.9)',
          }}
        >
          Karan
        </h1>
        <h1
          className="font-cinzel-deco text-4xl sm:text-7xl lg:text-8xl xl:text-9xl font-bold leading-none mb-6 sm:mb-8"
          style={{
            background: 'linear-gradient(135deg, #e09c28 0%, #f2d48e 50%, #c47f18 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            textShadow: 'none',
            filter: 'drop-shadow(0 0 30px rgba(196, 127, 24, 0.4))',
          }}
        >
          Acharya
        </h1>

        {/* Decorative divider */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <span className="w-8 h-px bg-[#c47f18]/40" />
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-[#c47f18]">
            <path d="M10 2L12 8H18L13 12L15 18L10 14L5 18L7 12L2 8H8L10 2Z" fill="currentColor" opacity="0.8" />
          </svg>
          <span className="w-8 h-px bg-[#c47f18]/40" />
        </div>

        {/* Tagline */}
        <p className="font-raleway font-light text-[#c0a888] text-sm sm:text-lg tracking-[0.08em] sm:tracking-[0.12em] mb-4 max-w-2xl mx-auto px-2">
          Bringing the divine to life through vibrant canvas, monumental murals,
          <br className="hidden sm:block" /> and sacred storytelling in every brushstroke.
        </p>

        {/* Stats row */}
        <div className="flex items-center justify-center gap-6 sm:gap-12 mt-6 sm:mt-8 mb-8 sm:mb-10">
          {[
            { value: '1.03M+', label: 'Followers' },
            { value: '3300+', label: 'Artworks' },
            { value: '30+', label: 'Years' },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <div className="font-cinzel text-lg sm:text-2xl font-bold text-[#e09c28]">{value}</div>
              <div className="font-raleway text-[10px] sm:text-xs tracking-widest text-[#8b7050] uppercase mt-1">{label}</div>
            </div>
          ))}
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#gallery"
            className="px-6 sm:px-8 py-3 sm:py-4 font-raleway text-xs sm:text-sm tracking-[0.15em] sm:tracking-[0.2em] uppercase text-[#080604] transition-all duration-300 hover:scale-105"
            style={{
              background: 'linear-gradient(135deg, #e09c28, #c47f18)',
              boxShadow: '0 0 30px rgba(196, 127, 24, 0.4)',
            }}
          >
            View Gallery
          </a>
          <a
            href="#commission"
            className="px-6 sm:px-8 py-3 sm:py-4 font-raleway text-xs sm:text-sm tracking-[0.15em] sm:tracking-[0.2em] uppercase text-[#c47f18] border border-[#c47f18]/60 hover:border-[#c47f18] hover:bg-[#c47f18]/10 transition-all duration-300"
          >
            Commission Art
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#c47f18]/50 hover:text-[#c47f18] transition-colors animate-bounce"
      >
        <span className="font-raleway text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown size={16} />
      </a>
    </section>
  );
}
