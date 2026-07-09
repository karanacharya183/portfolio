import { useEffect, useRef } from 'react';
import { Brush, Building2, Users, Sparkles } from 'lucide-react';

const SERVICES = [
  {
    icon: Brush,
    title: 'Canvas Paintings',
    subtitle: 'Original Artworks',
    desc: 'Hand-crafted mythological masterpieces on premium canvas — Krishna, Rama, Hanuman, Durga, and more. Each artwork is uniquely composed and painted with archival-grade pigments for lasting vibrancy.',
    features: ['Custom sizes (12" to 6ft)', 'Certificate of authenticity', 'Archival-grade materials', 'Worldwide shipping'],
    cta: 'Commission a Painting',
  },
  {
    icon: Building2,
    title: 'Murals',
    subtitle: 'Monumental Art',
    desc: 'Transform temples, mandirs, residences, and commercial spaces with breathtaking murals. From intimate pooja rooms to expansive temple walls — every mural becomes a pilgrimage destination.',
    features: ['Site consultation', 'Custom design & planning', 'Premium mural pigments', 'Temples & residences'],
    cta: 'Plan a Mural',
  },
  {
    icon: Users,
    title: 'Workshops',
    subtitle: 'Learn Devotional Art',
    desc: 'Immersive in-person and online workshops that teach the sacred art of mythological painting. Suitable for beginners to advanced artists seeking to deepen their connection with devotional art.',
    features: ['Beginner to advanced', 'Online & in-person', 'Step-by-step guidance', 'Material kits available'],
    cta: 'Join a Workshop',
  },
  {
    icon: Sparkles,
    title: 'Brand Collaborations',
    subtitle: 'Creative Partnerships',
    desc: 'Partner with Karan Acharya for exclusive brand storytelling through sacred art. Ideal for spiritual brands, cultural institutions, publishing houses, and collectors seeking authentic Indian mythological art.',
    features: ['Brand integration', 'Limited edition prints', 'Licensing & IP', 'Corporate gifting'],
    cta: 'Discuss Collaboration',
  },
];

export default function Services() {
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
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative py-16 sm:py-24 lg:py-32"
      style={{
        background: 'linear-gradient(180deg, #080604 0%, #0f0a05 50%, #080604 100%)',
      }}
    >
      {/* Top divider */}
      <div className="divider-gold mb-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-0">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-16">
          <div className="flex items-center gap-4 mb-4 justify-center">
            <span className="w-12 h-px bg-[#c47f18]/40" />
            <span className="font-raleway text-xs text-[#c47f18] tracking-[0.35em] uppercase reveal">What I Offer</span>
            <span className="w-12 h-px bg-[#c47f18]/40" />
          </div>
          <h2 className="reveal font-cinzel text-3xl sm:text-4xl lg:text-5xl font-bold text-[#f5ead8] mb-3 sm:mb-4">
            Services
          </h2>
          <p className="reveal font-raleway font-light text-[#8b7050] max-w-xl mx-auto text-sm sm:text-base px-2">
            From intimate canvases to monumental murals — every commission is a sacred collaboration.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6">
          {SERVICES.map(({ icon: Icon, title, subtitle, desc, features, cta }) => (
            <div
              key={title}
              className="reveal group relative flex flex-col p-5 sm:p-7 transition-all duration-500 hover:-translate-y-1"
              style={{
                background: 'rgba(20,14,6,0.8)',
                border: '1px solid rgba(196,127,24,0.2)',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(196,127,24,0.5)';
                (e.currentTarget as HTMLElement).style.boxShadow = '0 0 30px rgba(196,127,24,0.08)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(196,127,24,0.2)';
                (e.currentTarget as HTMLElement).style.boxShadow = 'none';
              }}
            >
              {/* Icon */}
              <div
                className="w-12 h-12 flex items-center justify-center mb-5"
                style={{
                  background: 'linear-gradient(135deg, rgba(196,127,24,0.2), rgba(196,127,24,0.05))',
                  border: '1px solid rgba(196,127,24,0.3)',
                }}
              >
                <Icon size={20} className="text-[#c47f18]" />
              </div>

              <div className="font-raleway text-xs text-[#c47f18] tracking-widest uppercase mb-1">
                {subtitle}
              </div>
              <h3 className="font-cinzel text-xl font-bold text-[#f5ead8] mb-4">{title}</h3>

              <p className="font-raleway font-light text-[#8b7050] text-sm leading-relaxed mb-5 flex-1">
                {desc}
              </p>

              {/* Features */}
              <ul className="space-y-2 mb-6">
                {features.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-[#c47f18] flex-shrink-0" />
                    <span className="font-raleway text-xs text-[#c0a888]">{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#commission"
                className="block text-center py-2.5 font-raleway text-xs tracking-[0.2em] uppercase text-[#c47f18] border border-[#c47f18]/30 hover:bg-[#c47f18] hover:text-[#080604] transition-all duration-300"
              >
                {cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
