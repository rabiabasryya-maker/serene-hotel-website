import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, X } from 'lucide-react';
import { HOTEL_IMAGES } from '../data/hotelData';

const TOUR_CHAPTERS = [
  {
    title: '01. Margalla Arrival & Sunset Architecture',
    subtitle: 'Stone-and-glass sanctuary beneath the Islamabad ridge',
    image: HOTEL_IMAGES.hero,
  },
  {
    title: '02. Signature Suites & Quiet Balconies',
    subtitle: 'Walnut craftsmanship with uninterrupted mountain vistas',
    image: HOTEL_IMAGES.premierSuite,
  },
  {
    title: '03. Rooftop Infinity Deck at Dusk',
    subtitle: 'Lantern-lit calm overlooking the evergreen foothills',
    image: HOTEL_IMAGES.rooftopPool,
  },
  {
    title: '04. Zafraan Brasserie & Lounge',
    subtitle: 'Candlelit Pakistani heritage and international dining',
    image: HOTEL_IMAGES.diningLobby,
  },
];

interface VideoPreviewModalProps {
  open: boolean;
  onClose: () => void;
  onExploreRooms: () => void;
}

export function VideoPreviewModal({
  open,
  onClose,
  onExploreRooms,
}: VideoPreviewModalProps) {
  const [chapter, setChapter] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!open || !playing) return;
    const timer = window.setInterval(() => {
      setChapter((prev) => (prev + 1) % TOUR_CHAPTERS.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [open, playing]);

  if (!open) return null;

  const current = TOUR_CHAPTERS[chapter];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Serene Hotel Islamabad Virtual Film Reel"
      className="fixed inset-0 z-50 bg-[#07130D]/90 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="max-w-4xl w-full bg-[#0E2A1F] border border-[#D4AF6A]/30 rounded-2xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 flex items-center justify-between border-b border-white/10 text-[#FAF7F1]">
          <div>
            <p className="text-xs tracking-[0.18em] uppercase text-[#E1BF7D]">
              Virtual Film Showcase
            </p>
            <h2 className="font-display text-2xl font-semibold">
              Serene Hotel Islamabad
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close virtual tour"
            className="w-10 h-10 rounded-full border border-white/20 text-white hover:bg-white/10 flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative aspect-[16/9] bg-black overflow-hidden">
          <img
            src={current.image}
            alt={current.title}
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover transition-transform duration-[4000ms] ease-out ${
              playing ? 'scale-105' : 'scale-100'
            }`}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#08150F]/90 via-transparent to-[#08150F]/25"
          />

          <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-[#FAF7F1]">
            <div>
              <p className="text-xs text-[#E1BF7D] font-medium mb-1">
                Chapter {chapter + 1} of {TOUR_CHAPTERS.length}
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold">
                {current.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#FAF7F1]/80 mt-0.5">
                {current.subtitle}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setChapter(
                    (chapter - 1 + TOUR_CHAPTERS.length) % TOUR_CHAPTERS.length
                  )
                }
                aria-label="Previous chapter"
                className="w-10 h-10 rounded-full bg-white/10 border border-white/25 flex items-center justify-center hover:bg-[#D4AF6A] hover:text-[#0E2A1F] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? 'Pause reel' : 'Play reel'}
                className="w-10 h-10 rounded-full bg-[#D4AF6A] text-[#0E2A1F] flex items-center justify-center hover:bg-[#E4C585] transition-colors cursor-pointer"
              >
                {playing ? (
                  <Pause className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Play className="w-4 h-4 fill-current ml-0.5" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={() =>
                  setChapter((chapter + 1) % TOUR_CHAPTERS.length)
                }
                aria-label="Next chapter"
                className="w-10 h-10 rounded-full bg-white/10 border border-white/25 flex items-center justify-center hover:bg-[#D4AF6A] hover:text-[#0E2A1F] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="px-6 py-4 flex flex-wrap items-center justify-between gap-3 bg-[#0B2118] text-xs text-[#FAF7F1]/80">
          <div className="flex items-center gap-2">
            {TOUR_CHAPTERS.map((item, idx) => (
              <button
                key={item.title}
                type="button"
                onClick={() => setChapter(idx)}
                className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                  idx === chapter
                    ? 'bg-[#D4AF6A] text-[#0E2A1F] font-semibold'
                    : 'bg-white/10 hover:bg-white/20'
                }`}
              >
                0{idx + 1}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              onExploreRooms();
            }}
            className="text-[#E1BF7D] font-semibold hover:underline cursor-pointer"
          >
            Explore Rooms &amp; Suites →
          </button>
        </div>
      </div>
    </div>
  );
}
