import { useEffect, useRef } from 'react';
import { Quote } from 'lucide-react';

const TESTIMONIALS = [
  {
    name: 'Rajesh Sharma',
    role: 'Temple Trust Chairman',
    location: 'Bengaluru',
    text: 'Karan Acharya transformed our temple walls into a living scripture. The mural of Sri Rama Darbar leaves every devotee speechless. His mastery of color and divine proportion is unparalleled.',
  },
  {
    name: 'Priya Venkataraman',
    role: 'Art Collector',
    location: 'Chennai',
    text: 'I commissioned a Krishna painting for my home pooja room and it has become the most cherished piece in my collection. The depth in the eyes, the way light emanates from the divine form — absolutely breathtaking.',
  },
  {
    name: 'Arjun Mehta',
    role: 'Workshop Participant',
    location: 'Mumbai',
    text: "Attending Karan's mythological art workshop was a spiritual experience as much as an artistic one. His guidance is patient, precise, and deeply knowledgeable about the sacred traditions behind each form.",
  },
  {
    name: 'Sunita Devi',
    role: 'Corporate Client',
    location: 'Delhi',
    text: 'We collaborated with Karan for our brand\'s Diwali campaign. His art elevated our communication to something truly sacred. The response from our community was overwhelming — he delivered beyond expectations.',
  },
];

export default function Testimonials() {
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
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="relative py-16 sm:py-24 lg:py-32"
      style={{ background: '#0a0806' }}
    >

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-14">
          <div className="flex items-center gap-4 mb-4 justify-center">
            <span className="w-12 h-px bg-[#c47f18]/40" />
            <span className="font-raleway text-xs text-[#c47f18] tracking-[0.35em] uppercase reveal">Testimonials</span>
            <span className="w-12 h-px bg-[#c47f18]/40" />
          </div>
          <h2 className="reveal font-cinzel text-3xl sm:text-4xl lg:text-5xl font-bold text-[#f5ead8] mb-3 sm:mb-4">
            Words of the Devotees
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6">
          {TESTIMONIALS.map(({ name, role, location, text }) => (
            <div
              key={name}
              className="reveal flex flex-col p-4 sm:p-6 transition-all duration-500"
              style={{
                background: 'rgba(16,10,4,0.7)',
                border: '1px solid rgba(196,127,24,0.15)',
              }}
            >
              <Quote size={22} className="text-[#c47f18]/40 mb-4 flex-shrink-0" />
              <p className="font-raleway font-light text-[#c0a888] text-sm leading-relaxed flex-1 mb-6 italic">
                "{text}"
              </p>
              <div style={{ borderTop: '1px solid rgba(196,127,24,0.15)' }} className="pt-4">
                <div className="font-cinzel text-sm text-[#f5ead8]">{name}</div>
                <div className="font-raleway text-xs text-[#8b7050] mt-0.5">{role}</div>
                <div className="font-raleway text-xs text-[#c47f18]/60 mt-0.5">{location}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
