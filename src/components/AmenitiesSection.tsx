import { useState } from 'react';
import {
  ArrowRight,
  Clock,
  Flower2,
  MapPin,
  UtensilsCrossed,
  Waves,
  Wifi,
  Wine,
} from 'lucide-react';
import { AMENITIES, HOTEL_IMAGES } from '../data/hotelData';

const AMENITY_ICONS: Record<string, typeof Waves> = {
  pool: Waves,
  dining: UtensilsCrossed,
  spa: Flower2,
  lounge: Wine,
  wifi: Wifi,
};

interface AmenitiesSectionProps {
  onBookStay: () => void;
}

export function AmenitiesSection({ onBookStay }: AmenitiesSectionProps) {
  const [activeId, setActiveId] = useState<string>(AMENITIES[0].id);
  const activeAmenity =
    AMENITIES.find((a) => a.id === activeId) || AMENITIES[0];

  return (
    <section
      id="amenities"
      className="relative bg-[#0E2A1F] text-[#FAF7F1] overflow-hidden"
    >
      {/* Anchor for Dining nav link */}
      <div id="dining" className="sr-only" aria-hidden="true" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Editorial + Interactive Amenity Icons */}
          <div className="lg:col-span-7 px-5 sm:px-8 lg:pr-10 py-16 lg:py-24 relative z-10 flex flex-col justify-center">
            <div className="flex items-center gap-2.5 text-xs tracking-[0.22em] uppercase text-[#E1BF7D] font-semibold mb-3">
              <span className="w-6 h-[1px] bg-[#D4AF6A]" aria-hidden="true" />
              <span>World-Class Amenities &amp; Dining</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-[1.12] text-[#FAF7F1] mb-4 text-balance">
              More Than a Stay — A Complete Experience
            </h2>

            <p className="text-sm sm:text-base text-[#FAF7F1]/80 max-w-xl leading-relaxed mb-8">
              Relax, dine, and unwind with curated facilities crafted for your
              comfort—from our heated Margalla-view infinity pool to saffron-led
              heritage dining at Zafraan Brasserie.
            </p>

            {/* 5 Amenity Selector Tiles */}
            <div
              role="tablist"
              aria-label="Hotel Amenities"
              className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-7"
            >
              {AMENITIES.map((item) => {
                const Icon = AMENITY_ICONS[item.id] || Waves;
                const isSelected = item.id === activeAmenity.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveId(item.id)}
                    className={`flex flex-col items-center justify-center text-center p-3.5 rounded-xl border transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A] ${
                      isSelected
                        ? 'bg-[#173D2E] border-[#D4AF6A] text-[#FAF7F1] shadow-lg'
                        : 'bg-[#0B2219]/75 border-white/15 text-[#FAF7F1]/80 hover:border-[#D4AF6A]/60 hover:bg-[#143628]'
                    }`}
                  >
                    <Icon
                      className={`w-6 h-6 mb-2 transition-transform duration-200 ${
                        isSelected ? 'text-[#E1BF7D] scale-105' : 'text-[#D4AF6A]'
                      }`}
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <span className="text-xs font-medium leading-tight">
                      {item.shortTitle}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Selected Amenity Detail Strip */}
            <div className="bg-[#0B2118]/90 border border-[#D4AF6A]/25 rounded-xl p-5 mb-7">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <h3 className="font-display text-2xl font-semibold text-[#E8C988]">
                  {activeAmenity.title}
                </h3>
                <div className="flex flex-wrap items-center gap-3 text-xs text-[#FAF7F1]/75">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#D4AF6A]" aria-hidden="true" />
                    <span>{activeAmenity.hours}</span>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#D4AF6A]" aria-hidden="true" />
                    <span>{activeAmenity.location}</span>
                  </span>
                </div>
              </div>
              <p className="text-sm text-[#FAF7F1]/85 leading-relaxed mb-3">
                {activeAmenity.description}
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#E1BF7D]">
                {activeAmenity.highlights.map((h, idx) => (
                  <span key={h} className="inline-flex items-center gap-2">
                    {idx > 0 && (
                      <span className="text-[#FAF7F1]/35" aria-hidden="true">
                        ·
                      </span>
                    )}
                    <span>{h}</span>
                  </span>
                ))}
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={onBookStay}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#D4AF6A] text-[#0E2A1F] text-sm font-semibold hover:bg-[#E1BF7D] transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Reserve Your Experience</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Photography Panel */}
          <div className="lg:col-span-5 relative min-h-[340px] lg:min-h-full overflow-hidden">
            <img
              src={
                activeAmenity.id === 'dining' || activeAmenity.id === 'lounge'
                  ? HOTEL_IMAGES.diningLobby
                  : HOTEL_IMAGES.rooftopPool
              }
              alt={
                activeAmenity.id === 'dining' || activeAmenity.id === 'lounge'
                  ? 'Zafraan Brasserie fine dining room and lobby bar at Serene Hotel Islamabad'
                  : 'Rooftop infinity swimming pool overlooking Margalla Hills at dusk'
              }
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-700"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#0E2A1F] via-[#0E2A1F]/25 to-transparent hidden lg:block"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0E2A1F] via-transparent to-transparent lg:hidden"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
