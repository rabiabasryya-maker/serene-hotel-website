import { ArrowRight, Play } from 'lucide-react';
import { HOTEL_IMAGES } from '../data/hotelData';

interface HeroSectionProps {
  onExploreRooms: () => void;
  onWatchVideo: () => void;
}

export function HeroSection({
  onExploreRooms,
  onWatchVideo,
}: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative min-h-[680px] lg:min-h-[780px] flex items-center pt-28 pb-32 overflow-hidden bg-[#0B1E16]"
    >
      {/* Background Cinematic Photography */}
      <img
        src={HOTEL_IMAGES.hero}
        alt="Serene Hotel Islamabad architectural exterior overlooking Faisal Mosque and the Margalla Hills at sunset"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center scale-[1.01]"
      />

      {/* Measured Contrast Scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#081912]/90 via-[#0B2118]/60 to-[#0B2118]/25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#081912]/80 via-transparent to-[#081912]/45"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 text-xs tracking-[0.22em] uppercase text-[#E1BF7D] font-medium mb-5">
            <span className="w-8 h-[1px] bg-[#D4AF6A]" aria-hidden="true" />
            <span>Welcome to Serene Hotel · Stay · Relax · Rejuvenate</span>
          </div>

          <h1
            className="font-display text-[#FAF7F1] font-semibold leading-[1.04] tracking-tight mb-6 text-balance"
            style={{ fontSize: 'clamp(2.65rem, 5.2vw, 4.4rem)' }}
          >
            Experience True Hospitality{' '}
            <span className="italic font-medium text-[#E1BF7D]">
              in Pakistan
            </span>
          </h1>

          <p className="text-base sm:text-lg text-[#FAF7F1]/88 leading-relaxed max-w-xl mb-9">
            Luxurious stay, breathtaking views, and unforgettable moments in
            Islamabad. Framed by the Margalla Hills and moments from Faisal
            Mosque.
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={onExploreRooms}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#D4AF6A] text-[#0E2A1F] text-sm font-semibold hover:bg-[#E4C585] transition-colors cursor-pointer shadow-lg whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Explore Our Rooms</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onWatchVideo}
              className="inline-flex items-center gap-3 text-sm font-medium text-[#FAF7F1] hover:text-[#E1BF7D] transition-colors cursor-pointer group whitespace-nowrap shrink-0 py-2 px-2 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A]"
            >
              <span className="w-11 h-11 rounded-full border border-[#FAF7F1]/55 bg-white/10 backdrop-blur-sm flex items-center justify-center group-hover:border-[#D4AF6A] group-hover:bg-[#D4AF6A]/20 transition-colors">
                <Play className="w-4 h-4 fill-current ml-0.5" aria-hidden="true" />
              </span>
              <span>Watch Video</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
