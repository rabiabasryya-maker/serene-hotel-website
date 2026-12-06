import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/hotelData';

const CATEGORIES: Array<'All' | GalleryItem['category']> = [
  'All',
  'Architecture',
  'Rooms & Suites',
  'Dining & Pool',
  'Islamabad Views',
];

export function GallerySection() {
  const [activeCategory, setActiveCategory] =
    useState<(typeof CATEGORIES)[number]>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, visibleItems.length]);

  const activeLightboxItem =
    lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      className="bg-[#F4EFE4] py-20 lg:py-24 border-b border-[#E5DEC9]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header & Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-2.5 text-xs tracking-[0.22em] uppercase text-[#9E7B3B] font-semibold mb-3">
              <span className="w-6 h-[1px] bg-[#B89047]" aria-hidden="true" />
              <span>Visual Portfolio</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0E2A1F] leading-[1.12] text-balance">
              A Glimpse Inside Serene Hotel
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery images"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-white border border-[#E5DEC9] rounded-xl"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#0E2A1F] text-[#FAF7F1]'
                      : 'text-[#516058] hover:text-[#0E2A1F] hover:bg-[#FAF7F1]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className={`group relative overflow-hidden rounded-2xl border border-[#E2D9C5] bg-[#E8E0CF] text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E2A1F] ${
                idx === 0 && visibleItems.length >= 4
                  ? 'sm:col-span-2 aspect-[16/9] sm:aspect-[2/1]'
                  : 'aspect-[4/3]'
              }`}
            >
              <img
                src={item.image}
                alt={item.title}
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover ${
                  item.objectPosition || 'object-center'
                } transition-transform duration-500 group-hover:scale-105`}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#081912]/85 via-[#081912]/15 to-transparent opacity-85 group-hover:opacity-95 transition-opacity"
              />
              <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#0E2A1F]/70 backdrop-blur-sm border border-white/20 text-[#FAF7F1] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Expand className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5 text-[#FAF7F1]">
                <p className="text-xs text-[#E1BF7D] font-medium mb-1">
                  {item.category}
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-semibold leading-tight">
                  {item.title}
                </h3>
                <p className="text-xs text-[#FAF7F1]/80 mt-1 line-clamp-1">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          className="fixed inset-0 z-50 bg-[#08150F]/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-[#0E2A1F] border border-[#D4AF6A]/25 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close gallery lightbox"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#08150F]/80 border border-white/20 text-[#FAF7F1] flex items-center justify-center hover:bg-[#D4AF6A] hover:text-[#0E2A1F] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="relative aspect-[16/10] bg-black">
              <img
                src={activeLightboxItem.image}
                alt={activeLightboxItem.title}
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover ${
                  activeLightboxItem.objectPosition || 'object-center'
                }`}
              />

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + visibleItems.length) %
                          visibleItems.length
                      )
                    }
                    aria-label="Previous gallery image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#08150F]/75 border border-white/25 text-white flex items-center justify-center hover:bg-[#D4AF6A] hover:text-[#0E2A1F] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % visibleItems.length)
                    }
                    aria-label="Next gallery image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#08150F]/75 border border-white/25 text-white flex items-center justify-center hover:bg-[#D4AF6A] hover:text-[#0E2A1F] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[#FAF7F1]">
              <div>
                <p className="text-xs text-[#E1BF7D] font-medium mb-1">
                  {activeLightboxItem.category} ·{' '}
                  <span className="tabular-nums">
                    {lightboxIndex + 1} / {visibleItems.length}
                  </span>
                </p>
                <h3 className="font-display text-2xl font-semibold">
                  {activeLightboxItem.title}
                </h3>
                <p className="text-sm text-[#FAF7F1]/80 mt-0.5">
                  {activeLightboxItem.caption}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
