import { useEffect, useRef } from 'react';
import { Instagram, ExternalLink, Award, Palette, Users, Star, Facebook, Twitter } from 'lucide-react';

const CAREER_HIGHLIGHTS = [
  { icon: Palette, text: '30+ Years of Artistic Experience' },
  { icon: Star, text: '18+ Years as a Professional Artist' },
  { icon: Palette, text: '3,300+ Original Artworks Created' },
  { icon: Award, text: '2,500+ Commissioned Projects Completed' },
  { icon: Users, text: '1.03M+ Followers Across Social Media' },
  { icon: Award, text: 'Mentioned & Appreciated by PM Shri Narendra Modi' },
  { icon: Star, text: 'Creator of the Globally Recognized "Angry Hanuman"' },
];

export default function About() {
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
      id="about"
      ref={sectionRef}
      className="relative py-16 sm:py-24 lg:py-32 overflow-hidden"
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

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section label */}
        <div className="flex items-center gap-3 sm:gap-4 mb-10 sm:mb-16">
          <span className="font-raleway text-xs text-[#c47f18] tracking-[0.35em] uppercase">About the Artist</span>
          <span className="flex-1 h-px bg-gradient-to-r from-[#c47f18]/40 to-transparent" />
        </div>

        {/* Top: Image + Intro side by side */}
        <div className="grid lg:grid-cols-2 gap-10 sm:gap-16 lg:gap-24 items-center mb-12 sm:mb-20">
          {/* Image side */}
          <div className="reveal relative max-w-md mx-auto lg:max-w-none">
            <div
              className="absolute -top-3 -left-3 sm:-top-4 sm:-left-4 right-6 sm:right-8 bottom-6 sm:bottom-8 border border-[#c47f18]/25"
              style={{ zIndex: 0 }}
            />
            <div className="relative z-10 overflow-hidden" style={{ aspectRatio: '3/4' }}>
              <img
                src="/hero_img.jpg"
                alt="Karan Acharya — Mythological & Devotional Artist"
                className="w-full h-full object-cover"
                style={{ filter: 'sepia(15%) contrast(1.05)' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080604]/60 via-transparent to-transparent" />
            </div>
            <div
              className="absolute bottom-4 sm:bottom-6 right-0 px-4 sm:px-6 py-3 sm:py-4 text-center z-20"
              style={{ background: 'rgba(8,6,4,0.92)', border: '1px solid rgba(196,127,24,0.4)' }}
            >
              <div className="font-cinzel text-xl sm:text-2xl font-bold text-[#e09c28]">1.03M+</div>
              <div className="font-raleway text-xs text-[#8b7050] tracking-widest uppercase mt-1">
                Social Media Followers
              </div>
            </div>
          </div>

          {/* Intro side */}
          <div>
            <h2 className="reveal font-cinzel text-3xl sm:text-4xl lg:text-5xl font-bold text-[#f5ead8] mb-2 leading-tight">
              Kiran Kumar
            </h2>
            <h3
              className="reveal font-cinzel text-xl sm:text-2xl lg:text-3xl mb-4 sm:mb-6"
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

            <p className="reveal font-raleway font-light text-[#c0a888] leading-relaxed mb-4 sm:mb-5 text-sm sm:text-base">
              Karan Acharya is an internationally recognized Indian mythological and devotional artist,
              renowned for transforming sacred stories into timeless works of art. Inspired by India's
              rich spiritual heritage and the artistic legacy of Raja Ravi Varma, his paintings blend
              classical aesthetics with contemporary realism, creating artworks that evoke devotion,
              preserve tradition, and inspire generations.
            </p>
            <p className="reveal font-raleway font-light text-[#c0a888] leading-relaxed mb-4 sm:mb-5 text-sm sm:text-base">
              With over 30 years of artistic experience and 18 years as a professional artist, Karan
              has dedicated his life to preserving India's spiritual and cultural heritage through art.
              Throughout his journey, he has created 3,300+ original artworks and successfully completed
              2,500+ commissioned projects for temples, spiritual organizations, private collectors,
              cultural institutions, and brands across India and around the world.
            </p>

            {/* Tags */}
            <div className="reveal flex flex-wrap gap-1.5 sm:gap-2 mb-5 sm:mb-6">
              {['Canvas Paintings', 'Temple Murals', 'Krishna Art', 'Ramayana', 'Workshops', 'Commissions', 'Angry Hanuman'].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 font-raleway text-xs tracking-wider text-[#c47f18] border border-[#c47f18]/30"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Social links */}
            <div className="reveal flex gap-3 sm:gap-4 flex-wrap items-center">
              <a
                href="https://www.instagram.com/karanacharya.kk"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 font-raleway text-[10px] sm:text-xs tracking-widest uppercase text-[#c47f18] border border-[#c47f18]/40 hover:bg-[#c47f18]/10 hover:border-[#c47f18] transition-all duration-300"
              >
                <Instagram size={14} />
                Instagram
              </a>
              <a
                href="https://www.facebook.com/krishna.acharya.865156/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 font-raleway text-[10px] sm:text-xs tracking-widest uppercase text-[#c47f18] border border-[#c47f18]/40 hover:bg-[#c47f18]/10 hover:border-[#c47f18] transition-all duration-300"
              >
                <Facebook size={14} />
                Facebook
              </a>
              <a
                href="https://x.com/karanacharya7"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 font-raleway text-[10px] sm:text-xs tracking-widest uppercase text-[#c47f18] border border-[#c47f18]/40 hover:bg-[#c47f18]/10 hover:border-[#c47f18] transition-all duration-300"
              >
                <Twitter size={14} />
                X
              </a>
              <a
                href="#commission"
                className="flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 font-raleway text-[10px] sm:text-xs tracking-widest uppercase text-[#080604] transition-all duration-300 hover:scale-105"
                style={{ background: 'linear-gradient(135deg, #e09c28, #c47f18)' }}
              >
                <ExternalLink size={14} />
                Work With Me
              </a>
            </div>
          </div>
        </div>

        {/* Bottom: Full-width bio continuation + career highlights in two columns */}
        <div className="grid lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-20">
          {/* Left: remaining bio + quote */}
          <div>
            <p className="reveal font-raleway font-light text-[#c0a888] leading-relaxed mb-4 sm:mb-5 text-sm sm:text-base">
              Karan rose to international prominence through his iconic "Angry Hanuman" artwork, which
              became one of the most widely recognized and shared devotional artworks across the globe.
              The artwork received national recognition when Hon'ble Prime Minister Shri Narendra Modi
              publicly mentioned Karan Acharya by name and praised his artwork during a public address,
              describing it as a matter of pride for Mangaluru.
            </p>
            <p className="reveal font-raleway font-light text-[#c0a888] leading-relaxed mb-4 sm:mb-5 text-sm sm:text-base">
              Today, Karan has built one of the world's largest online communities dedicated to
              mythological and devotional art, with a combined audience of over 1.03 million followers
              across social media, including 673K+ on Instagram, 183K+ on Facebook, 165K+ on X, and
              12K+ on LinkedIn.
            </p>
            <p className="reveal font-raleway font-light text-[#c0a888] leading-relaxed mb-4 sm:mb-5 text-sm sm:text-base">
              Based in Udupi, Karnataka, India, Karan continues to create original paintings that
              bridge art and spirituality. Every artwork is approached not merely as a painting but as
              an offering of devotion — crafted with meticulous research, respect for scriptural
              authenticity, and a deep commitment to preserving India's timeless artistic traditions.
            </p>

            {/* Quote */}
            <div
              className="reveal mt-4 px-4 sm:px-6 py-4 sm:py-5"
              style={{ borderLeft: '3px solid rgba(196,127,24,0.5)', background: 'rgba(196,127,24,0.04)' }}
            >
              <p className="font-raleway italic text-[#c0a888] text-xs sm:text-sm leading-relaxed">
                "For me, painting is more than creating an image — it is an act of devotion. Every
                brushstroke is an offering, every composition is a prayer, and every artwork is an
                invitation to experience the divine."
              </p>
            </div>
          </div>

          {/* Right: Career Highlights */}
          <div className="reveal">
            <h4 className="font-cinzel text-sm tracking-[0.2em] uppercase text-[#c47f18] mb-6">
              Career Highlights
            </h4>
            <div className="space-y-4">
              {CAREER_HIGHLIGHTS.map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="flex items-center gap-4 pb-4"
                  style={{ borderBottom: '1px solid rgba(196,127,24,0.1)' }}
                >
                  <div
                    className="w-10 h-10 flex items-center justify-center flex-shrink-0"
                    style={{
                      border: '1px solid rgba(196,127,24,0.3)',
                      background: 'rgba(196,127,24,0.05)',
                    }}
                  >
                    <Icon size={16} className="text-[#c47f18]" />
                  </div>
                  <span className="font-raleway text-sm text-[#c0a888]">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
