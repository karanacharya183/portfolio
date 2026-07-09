import { useEffect, useRef } from 'react';
import { MessageSquare, PenLine, Palette, Package } from 'lucide-react';

const STEPS = [
  {
    number: '01',
    icon: MessageSquare,
    title: 'Consultation',
    desc: 'Share your vision, space requirements, and spiritual intent. Every commission begins with understanding the story you wish to bring to life.',
  },
  {
    number: '02',
    icon: PenLine,
    title: 'Concept & Design',
    desc: 'Detailed sketches and composition plans are shared for your approval. Iconography, color palettes, and divine symbolism are carefully considered.',
  },
  {
    number: '03',
    icon: Palette,
    title: 'Creation',
    desc: 'The sacred work begins. Progress updates are shared throughout the creation process, ensuring the piece resonates with your vision.',
  },
  {
    number: '04',
    icon: Package,
    title: 'Delivery',
    desc: 'Your artwork is carefully packaged and delivered — with a certificate of authenticity and care instructions to preserve its beauty for generations.',
  },
];

export default function Process() {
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
      id="process"
      ref={sectionRef}
      className="relative py-16 sm:py-24 lg:py-32 overflow-hidden"
      style={{ background: '#080604' }}
    >

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 40% at 50% 50%, rgba(196,127,24,0.04) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-16">
          <div className="flex items-center gap-4 mb-4 justify-center">
            <span className="w-12 h-px bg-[#c47f18]/40" />
            <span className="font-raleway text-xs text-[#c47f18] tracking-[0.35em] uppercase reveal">How It Works</span>
            <span className="w-12 h-px bg-[#c47f18]/40" />
          </div>
          <h2 className="reveal font-cinzel text-3xl sm:text-4xl lg:text-5xl font-bold text-[#f5ead8] mb-3 sm:mb-4">
            The Creative Journey
          </h2>
          <p className="reveal font-raleway font-light text-[#8b7050] max-w-xl mx-auto text-sm sm:text-base px-2">
            A thoughtful, collaborative process that honors both art and devotion.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
            {STEPS.map(({ number, icon: Icon, title, desc }) => (
              <div key={number} className="reveal relative text-center">
                {/* Step number + icon */}
                <div className="relative inline-flex flex-col items-center mb-4 sm:mb-6">
                  <div
                    className="w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center relative z-10"
                    style={{
                      background: 'linear-gradient(135deg, rgba(196,127,24,0.2), rgba(196,127,24,0.05))',
                      border: '1px solid rgba(196,127,24,0.4)',
                    }}
                  >
                    <Icon size={22} className="text-[#c47f18]" />
                  </div>
                  <span
                    className="absolute -top-3 -right-3 font-cinzel text-xs font-bold text-[#c47f18] bg-[#080604] px-1"
                  >
                    {number}
                  </span>
                </div>

                <h3 className="font-cinzel text-sm sm:text-lg font-bold text-[#f5ead8] mb-2 sm:mb-3">{title}</h3>
                <p className="font-raleway font-light text-[#8b7050] text-xs sm:text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
