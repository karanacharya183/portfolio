import { useEffect, useRef, useState, useMemo, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { galleryItems, type GalleryItem } from '../data/galleryItems';
import GalleryCarousel from './GalleryCarousel';

const COLLECTIONS = ['All', ...Array.from(new Set(galleryItems.map((i) => i.collection)))];

export default function Gallery() {
  const [active, setActive] = useState('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const lightboxVideoRef = useRef<HTMLVideoElement | null>(null);

  const filtered = useMemo(
    () => (active === 'All' ? galleryItems : galleryItems.filter((i) => i.collection === active)),
    [active],
  );

  const lightboxItem: GalleryItem | null =
    lightboxIdx !== null ? filtered[lightboxIdx] ?? null : null;

  const openLightbox = useCallback(
    (item: GalleryItem) => {
      const idx = filtered.indexOf(item);
      if (idx !== -1) setLightboxIdx(idx);
    },
    [filtered],
  );

  const closeLightbox = useCallback(() => {
    lightboxVideoRef.current?.pause();
    setLightboxIdx(null);
  }, []);

  const goLightbox = useCallback(
    (dir: -1 | 1) => {
      lightboxVideoRef.current?.pause();
      setLightboxIdx((prev) => {
        if (prev === null) return null;
        const next = prev + dir;
        if (next < 0 || next >= filtered.length) return prev;
        return next;
      });
    },
    [filtered.length],
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 80);
            });
          }
        });
      },
      { threshold: 0.05 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (lightboxIdx !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [lightboxIdx]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') goLightbox(-1);
      else if (e.key === 'ArrowRight') goLightbox(1);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [lightboxIdx, closeLightbox, goLightbox]);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative py-16 sm:py-24 lg:py-32"
      style={{ background: '#0a0806' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-16">
          <div className="flex items-center gap-4 mb-4 justify-center">
            <span className="w-12 h-px bg-[#c47f18]/40" />
            <span className="font-raleway text-xs text-[#c47f18] tracking-[0.35em] uppercase reveal">
              Portfolio
            </span>
            <span className="w-12 h-px bg-[#c47f18]/40" />
          </div>
          <h2 className="reveal font-cinzel text-3xl sm:text-4xl lg:text-5xl font-bold text-[#f5ead8] mb-3 sm:mb-4">
            Sacred Works
          </h2>
          <p className="reveal font-raleway font-light text-[#8b7050] max-w-xl mx-auto text-sm sm:text-base px-2">
            Each painting is a prayer — a dialogue between the artist's hand and the divine.
          </p>
        </div>

        {/* Collection filter tabs */}
        <div className="reveal flex items-center gap-2 mb-8 sm:mb-12 flex-wrap justify-center overflow-x-auto pb-2">
          {COLLECTIONS.map((col) => (
            <button
              key={col}
              onClick={() => setActive(col)}
              className={`px-3 sm:px-5 py-1.5 sm:py-2 font-raleway text-[10px] sm:text-xs tracking-[0.15em] sm:tracking-[0.2em] uppercase transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                active === col
                  ? 'text-[#080604]'
                  : 'text-[#8b7050] border border-[#c47f18]/20 hover:border-[#c47f18]/60 hover:text-[#c47f18]'
              }`}
              style={
                active === col
                  ? { background: 'linear-gradient(135deg, #e09c28, #c47f18)' }
                  : {}
              }
            >
              {col}
            </button>
          ))}
        </div>

        {/* Carousel */}
        <div className="reveal">
          <GalleryCarousel items={filtered} onItemClick={openLightbox} />
        </div>

        {/* CTA */}
        <div className="reveal text-center mt-8 sm:mt-12">
          <a
            href="https://www.instagram.com/karanacharya.kk"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 sm:gap-3 px-5 sm:px-8 py-3 sm:py-4 font-raleway text-xs sm:text-sm tracking-[0.15em] sm:tracking-[0.2em] uppercase text-[#c47f18] border border-[#c47f18]/40 hover:bg-[#c47f18]/10 hover:border-[#c47f18] transition-all duration-300"
          >
            View Full Portfolio on Instagram
          </a>
        </div>
      </div>

      {/* Fullscreen lightbox */}
      {lightboxItem && lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4"
          style={{ background: 'rgba(4,3,2,0.96)' }}
          onClick={closeLightbox}
        >
          {/* Close */}
          <button
            className="absolute top-4 right-4 sm:top-6 sm:right-6 text-[#c47f18] hover:text-[#f5ead8] transition-colors z-10"
            onClick={closeLightbox}
            aria-label="Close lightbox"
          >
            <X size={24} className="sm:w-7 sm:h-7" />
          </button>

          {/* Prev */}
          {lightboxIdx > 0 && (
            <button
              className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-10 w-9 h-9 sm:w-12 sm:h-12 flex items-center justify-center bg-[#080604]/80 border border-[#c47f18]/30 text-[#c47f18] hover:bg-[#c47f18]/20 hover:border-[#c47f18] transition-all"
              onClick={(e) => { e.stopPropagation(); goLightbox(-1); }}
              aria-label="Previous item"
            >
              <ChevronLeft size={20} className="sm:w-6 sm:h-6" />
            </button>
          )}

          {/* Next */}
          {lightboxIdx < filtered.length - 1 && (
            <button
              className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-10 w-9 h-9 sm:w-12 sm:h-12 flex items-center justify-center bg-[#080604]/80 border border-[#c47f18]/30 text-[#c47f18] hover:bg-[#c47f18]/20 hover:border-[#c47f18] transition-all"
              onClick={(e) => { e.stopPropagation(); goLightbox(1); }}
              aria-label="Next item"
            >
              <ChevronRight size={20} className="sm:w-6 sm:h-6" />
            </button>
          )}

          {/* Content */}
          <div
            className="relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            {lightboxItem.type === 'image' ? (
              <img
                src={lightboxItem.src}
                alt={lightboxItem.title}
                className="w-full h-auto object-contain"
                style={{ maxHeight: '80vh' }}
              />
            ) : (
              <video
                key={lightboxItem.src}
                ref={lightboxVideoRef}
                src={lightboxItem.src}
                poster={lightboxItem.poster}
                controls
                autoPlay
                playsInline
                className="w-full h-auto"
                style={{ maxHeight: '80vh' }}
              />
            )}
            <div className="mt-3 sm:mt-4 text-center px-2">
              <span className="font-raleway text-[10px] sm:text-xs text-[#c47f18] tracking-widest uppercase">
                {lightboxItem.collection}
              </span>
              <h3 className="font-cinzel text-base sm:text-xl text-[#f5ead8] mt-1">{lightboxItem.title}</h3>
              <span className="font-raleway text-[10px] sm:text-xs text-[#8b7050] tracking-wider mt-2 inline-block">
                {lightboxIdx + 1} / {filtered.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
