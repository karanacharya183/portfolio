import { useEffect, useRef } from 'react';
import { Play } from 'lucide-react';

const VIDEOS = [
  {
    id: 'WPfSWMXxPWs',
    title: 'The Art of Karan Acharya',
    aspect: '16/9',
  },
  {
    id: 'x35iMLAG1YU',
    title: 'Creative Process & Journey',
    aspect: '16/9',
  },
  {
    id: 'xjlEbZYv-Gk',
    title: 'Behind the Brushstrokes',
    aspect: '16/9',
  },
];

export default function Videos() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 120);
            });
          }
        });
      },
      { threshold: 0.05 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="videos"
      ref={sectionRef}
      className="relative py-16 sm:py-24 lg:py-32 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #080604 0%, #0d0a06 50%, #080604 100%)',
      }}
    >
      {/* Subtle background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 40% at 50% 50%, rgba(196,127,24,0.06) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-16">
          <div className="flex items-center gap-4 mb-4 justify-center">
            <span className="w-12 h-px bg-[#c47f18]/40" />
            <span className="font-raleway text-xs text-[#c47f18] tracking-[0.35em] uppercase reveal">
              Watch
            </span>
            <span className="w-12 h-px bg-[#c47f18]/40" />
          </div>
          <h2 className="reveal font-cinzel text-3xl sm:text-4xl lg:text-5xl font-bold text-[#f5ead8] mb-3 sm:mb-4">
            Videos
          </h2>
        </div>

        {/* Video grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6 items-start">
          {VIDEOS.map(({ id, title, aspect }) => (
            <div key={id} className="reveal">
              <div
                className="relative overflow-hidden group"
                style={{
                  border: '1px solid rgba(196,127,24,0.2)',
                  aspectRatio: aspect,
                }}
              >
                <iframe
                  src={`https://www.youtube.com/embed/${id}`}
                  title={title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  loading="lazy"
                  className="absolute inset-0 w-full h-full"
                />
              </div>
              <div className="mt-2 sm:mt-3 flex items-center gap-2">
                <Play size={14} className="text-[#c47f18] flex-shrink-0" />
                <h3 className="font-cinzel text-xs sm:text-sm text-[#f5ead8]">{title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
