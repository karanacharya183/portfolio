import { useEffect, useState, useMemo, useCallback, useRef } from 'react';
import { Link } from 'react-router-dom';
import { X, ChevronLeft, ChevronRight, ArrowLeft, Play } from 'lucide-react';
import { type GalleryItem } from '../data/galleryItems';
import { useGalleryItems } from '../hooks/useGalleryItems';

function GalleryTile({
  item,
  idx,
  onOpen,
}: {
  item: GalleryItem;
  idx: number;
  onOpen: (idx: number) => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <button
      ref={ref}
      onClick={() => onOpen(idx)}
      className={`group relative overflow-hidden cursor-pointer focus:outline-none transition-all duration-700 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
      style={{ border: '1px solid rgba(196,127,24,0.15)' }}
    >
      <div className="aspect-square overflow-hidden">
        {item.type === 'image' ? (
          <img
            src={item.src}
            alt={item.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="relative w-full h-full bg-[#0a0806]">
            {item.poster ? (
              <img
                src={item.poster}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-[#100b04]">
                <Play size={32} className="text-[#c47f18]/50" />
              </div>
            )}
            <div className="absolute top-2 left-2 flex items-center gap-1 px-2 py-0.5 bg-[#080604]/80 pointer-events-none">
              <Play size={10} className="text-[#c47f18]" />
              <span className="font-raleway text-[9px] text-[#c47f18] tracking-wider uppercase">
                Video
              </span>
            </div>
          </div>
        )}
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-[#080604]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="absolute bottom-0 left-0 right-0 p-2 sm:p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
        <span className="font-raleway text-[9px] sm:text-[10px] tracking-widest text-[#c47f18] uppercase">
          {item.collection}
        </span>
        <h3 className="font-cinzel text-xs sm:text-sm text-[#f5ead8] mt-0.5 line-clamp-1">
          {item.title}
        </h3>
      </div>
      <div className="absolute inset-0 border-2 border-[#c47f18]/0 group-hover:border-[#c47f18]/50 transition-all duration-300 pointer-events-none" />
    </button>
  );
}

export default function GalleryPage() {
  const { items: galleryItems, loading } = useGalleryItems();
  const [active, setActive] = useState('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const lightboxVideoRef = useRef<HTMLVideoElement | null>(null);

  const collections = useMemo(
    () => ['All', ...Array.from(new Set(galleryItems.map((i) => i.collection)))],
    [galleryItems],
  );

  const filtered = useMemo(
    () => (active === 'All' ? galleryItems : galleryItems.filter((i) => i.collection === active)),
    [active, galleryItems],
  );

  const lightboxItem: GalleryItem | null =
    lightboxIdx !== null ? filtered[lightboxIdx] ?? null : null;

  const openLightbox = useCallback(
    (idx: number) => {
      setLightboxIdx(idx);
    },
    [],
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
    window.scrollTo(0, 0);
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
    <main
      className="min-h-screen pt-20 sm:pt-24 pb-16 sm:pb-24"
      style={{ background: '#0a0806' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Back link */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-raleway text-xs tracking-widest uppercase text-[#c47f18] hover:text-[#e09c28] transition-colors mb-8 sm:mb-12"
        >
          <ArrowLeft size={14} />
          Back to Home
        </Link>

        {/* Header */}
        <div className="text-center mb-10 sm:mb-14">
          <div className="flex items-center gap-4 mb-4 justify-center">
            <span className="w-12 h-px bg-[#c47f18]/40" />
            <span className="font-raleway text-xs text-[#c47f18] tracking-[0.35em] uppercase">
              Full Collection
            </span>
            <span className="w-12 h-px bg-[#c47f18]/40" />
          </div>
          <h1 className="font-cinzel text-3xl sm:text-4xl lg:text-5xl font-bold text-[#f5ead8] mb-3 sm:mb-4">
            Gallery
          </h1>
          <p className="font-raleway font-light text-[#8b7050] max-w-xl mx-auto text-sm sm:text-base px-2">
            Explore the complete collection of mythological and devotional artworks.
          </p>
        </div>

        {/* Collection filter tabs */}
        <div className="flex items-center gap-2 mb-8 sm:mb-12 flex-wrap justify-center overflow-x-auto pb-2">
          {collections.map((col) => (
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

        {/* Item count */}
        <div className="text-center mb-6">
          <span className="font-raleway text-xs text-[#8b7050] tracking-wider">
            {filtered.length} {filtered.length === 1 ? 'artwork' : 'artworks'}
          </span>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {filtered.map((item, idx) => (
            <GalleryTile
              key={`${active}-${item.src}`}
              item={item}
              idx={idx}
              onOpen={openLightbox}
            />
          ))}
        </div>

        {loading && filtered.length === 0 && (
          <p className="text-center font-raleway text-[#8b7050] text-sm py-16">
            Loading artworks…
          </p>
        )}

        {!loading && filtered.length === 0 && (
          <p className="text-center font-raleway text-[#8b7050] text-sm py-16">
            No artworks in this collection.
          </p>
        )}
      </div>

      {/* Fullscreen lightbox */}
      {lightboxItem && lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4"
          style={{ background: 'rgba(4,3,2,0.96)' }}
          onClick={closeLightbox}
        >
          <button
            className="absolute top-4 right-4 sm:top-6 sm:right-6 text-[#c47f18] hover:text-[#f5ead8] transition-colors z-10"
            onClick={closeLightbox}
            aria-label="Close lightbox"
          >
            <X size={24} className="sm:w-7 sm:h-7" />
          </button>

          {lightboxIdx > 0 && (
            <button
              className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-10 w-9 h-9 sm:w-12 sm:h-12 flex items-center justify-center bg-[#080604]/80 border border-[#c47f18]/30 text-[#c47f18] hover:bg-[#c47f18]/20 hover:border-[#c47f18] transition-all"
              onClick={(e) => { e.stopPropagation(); goLightbox(-1); }}
              aria-label="Previous item"
            >
              <ChevronLeft size={20} className="sm:w-6 sm:h-6" />
            </button>
          )}

          {lightboxIdx < filtered.length - 1 && (
            <button
              className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-10 w-9 h-9 sm:w-12 sm:h-12 flex items-center justify-center bg-[#080604]/80 border border-[#c47f18]/30 text-[#c47f18] hover:bg-[#c47f18]/20 hover:border-[#c47f18] transition-all"
              onClick={(e) => { e.stopPropagation(); goLightbox(1); }}
              aria-label="Next item"
            >
              <ChevronRight size={20} className="sm:w-6 sm:h-6" />
            </button>
          )}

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
              <h3 className="font-cinzel text-base sm:text-xl text-[#f5ead8] mt-1">
                {lightboxItem.title}
              </h3>
              <span className="font-raleway text-[10px] sm:text-xs text-[#8b7050] tracking-wider mt-2 inline-block">
                {lightboxIdx + 1} / {filtered.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
