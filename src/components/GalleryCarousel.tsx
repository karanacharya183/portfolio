import { useRef, useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import type { GalleryItem } from '../data/galleryItems';

interface Props {
  items: GalleryItem[];
  onItemClick: (item: GalleryItem) => void;
}

export default function GalleryCarousel({ items, onItemClick }: Props) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [total, setTotal] = useState(items.length);
  const videoRefs = useRef<Map<number, HTMLVideoElement>>(new Map());

  useEffect(() => {
    setTotal(items.length);
    setCurrent(0);
    if (trackRef.current) trackRef.current.scrollLeft = 0;
  }, [items]);

  const pauseAllVideos = useCallback(() => {
    videoRefs.current.forEach((v) => {
      if (!v.paused) v.pause();
    });
  }, []);

  const scrollTo = useCallback(
    (idx: number) => {
      const track = trackRef.current;
      if (!track) return;
      const slide = track.children[idx] as HTMLElement | undefined;
      if (!slide) return;
      pauseAllVideos();
      track.scrollTo({ left: slide.offsetLeft, behavior: 'smooth' });
    },
    [pauseAllVideos],
  );

  const prev = () => scrollTo(Math.max(0, current - 1));
  const next = () => scrollTo(Math.min(total - 1, current + 1));

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const onScroll = () => {
      const scrollLeft = track.scrollLeft;
      const slideWidth = track.clientWidth;
      const idx = Math.round(scrollLeft / slideWidth);
      setCurrent(idx);
    };

    track.addEventListener('scroll', onScroll, { passive: true });
    return () => track.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prev();
      else if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  });

  const handleVideoPlay = (idx: number) => {
    videoRefs.current.forEach((v, i) => {
      if (i !== idx && !v.paused) v.pause();
    });
  };

  if (items.length === 0) {
    return (
      <p className="text-center font-raleway text-[#8b7050] text-sm py-12">
        No items in this collection.
      </p>
    );
  }

  return (
    <div className="relative group/carousel">
      {/* Track */}
      <div
        ref={trackRef}
        className="carousel-track flex snap-x snap-mandatory overflow-x-auto"
      >
        {items.map((item, idx) => (
          <div
            key={item.src}
            className="carousel-slide flex-shrink-0 w-full snap-center flex items-center justify-center px-2"
          >
            {item.type === 'image' ? (
              <div
                className="relative cursor-pointer overflow-hidden w-full max-w-4xl mx-auto"
                style={{ border: '1px solid rgba(196,127,24,0.2)' }}
                onClick={() => onItemClick(item)}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-auto max-h-[60vh] sm:max-h-[75vh] object-contain bg-[#0a0806]"
                />
                <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 bg-gradient-to-t from-[#080604]/90 to-transparent">
                  <span className="font-raleway text-[10px] sm:text-xs tracking-widest text-[#c47f18] uppercase">
                    {item.collection}
                  </span>
                  <h3 className="font-cinzel text-sm sm:text-base text-[#f5ead8] mt-0.5 sm:mt-1">
                    {item.title}
                  </h3>
                </div>
              </div>
            ) : (
              <div
                className="relative w-full max-w-4xl mx-auto cursor-pointer"
                style={{ border: '1px solid rgba(196,127,24,0.2)' }}
                onClick={() => onItemClick(item)}
              >
                <video
                  ref={(el) => {
                    if (el) videoRefs.current.set(idx, el);
                    else videoRefs.current.delete(idx);
                  }}
                  src={item.src}
                  poster={item.poster}
                  controls
                  playsInline
                  preload="metadata"
                  onPlay={() => handleVideoPlay(idx)}
                  className="w-full max-h-[60vh] sm:max-h-[75vh] bg-[#0a0806]"
                />
                <div className="absolute top-2 left-2 sm:top-3 sm:left-3 flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-0.5 sm:py-1 bg-[#080604]/80 pointer-events-none">
                  <Play size={10} className="sm:w-3 sm:h-3 text-[#c47f18]" />
                  <span className="font-raleway text-[10px] sm:text-xs text-[#c47f18] tracking-wider uppercase">
                    Video
                  </span>
                </div>
                <div className="p-3 sm:p-4 bg-[#0a0806]">
                  <span className="font-raleway text-[10px] sm:text-xs tracking-widest text-[#c47f18] uppercase">
                    {item.collection}
                  </span>
                  <h3 className="font-cinzel text-sm sm:text-base text-[#f5ead8] mt-0.5 sm:mt-1">
                    {item.title}
                  </h3>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Prev / Next buttons */}
      {total > 1 && (
        <>
          <button
            onClick={prev}
            disabled={current === 0}
            aria-label="Previous slide"
            className="absolute left-1 sm:left-2 top-1/2 -translate-y-1/2 z-10 w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center bg-[#080604]/80 border border-[#c47f18]/30 text-[#c47f18] hover:bg-[#c47f18]/20 hover:border-[#c47f18] transition-all disabled:opacity-30 disabled:cursor-default"
          >
            <ChevronLeft size={16} className="sm:w-5 sm:h-5" />
          </button>
          <button
            onClick={next}
            disabled={current === total - 1}
            aria-label="Next slide"
            className="absolute right-1 sm:right-2 top-1/2 -translate-y-1/2 z-10 w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center bg-[#080604]/80 border border-[#c47f18]/30 text-[#c47f18] hover:bg-[#c47f18]/20 hover:border-[#c47f18] transition-all disabled:opacity-30 disabled:cursor-default"
          >
            <ChevronRight size={16} className="sm:w-5 sm:h-5" />
          </button>
        </>
      )}

      {/* Dots */}
      {/* {total > 1 && (
        <div className="flex items-center justify-center gap-1.5 mt-6 flex-wrap">
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                i === current
                  ? 'bg-[#c47f18] scale-125'
                  : 'bg-[#c47f18]/25 hover:bg-[#c47f18]/50'
              }`}
            />
          ))}
        </div>
      )} */}

      {/* Counter */}
      <div className="text-center mt-3">
        <span className="font-raleway text-xs text-[#8b7050] tracking-wider">
          {current + 1} / {total}
        </span>
      </div>
    </div>
  );
}
