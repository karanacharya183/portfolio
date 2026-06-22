import { useEffect, useRef, useState } from 'react';

const STATS = [
  { value: 670, suffix: 'K+', label: 'Instagram Followers', detail: '@karanacharya.kk' },
  { value: 1656, suffix: '+', label: 'Artworks Created', detail: 'Canvas & Murals' },
  { value: 8, suffix: '+', label: 'Years of Mastery', detail: 'Dedicated Practice' },
  { value: 100, suffix: '+', label: 'Commissioned Works', detail: 'Worldwide Clients' },
];

function useCountUp(target: number, duration = 1600, active: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [active, target, duration]);
  return count;
}

function StatCard({ value, suffix, label, detail, active }: typeof STATS[0] & { active: boolean }) {
  const count = useCountUp(value, 1600, active);
  return (
    <div className="text-center py-10 px-6 relative group" style={{ borderRight: '1px solid rgba(196,127,24,0.12)' }}>
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, rgba(196,127,24,0.05) 0%, transparent 70%)' }}
      />
      <div
        className="font-cinzel text-5xl lg:text-6xl font-bold mb-2"
        style={{
          background: 'linear-gradient(135deg, #e09c28, #f2d48e, #c47f18)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}
      >
        {count}{suffix}
      </div>
      <div className="font-cinzel text-base text-[#f5ead8] mb-1">{label}</div>
      <div className="font-raleway text-xs text-[#8b7050] tracking-wider">{detail}</div>
    </div>
  );
}

export default function Stats() {
  const [active, setActive] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setActive(true);
      },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #100b04 0%, #080604 50%, #0f0a04 100%)',
        borderTop: '1px solid rgba(196,127,24,0.2)',
        borderBottom: '1px solid rgba(196,127,24,0.2)',
      }}
    >
      {/* Ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 80% at 50% 50%, rgba(196,127,24,0.06) 0%, transparent 70%)',
        }}
      />
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4" style={{ borderLeft: '1px solid rgba(196,127,24,0.12)' }}>
          {STATS.map((stat) => (
            <StatCard key={stat.label} {...stat} active={active} />
          ))}
        </div>
      </div>
    </section>
  );
}
