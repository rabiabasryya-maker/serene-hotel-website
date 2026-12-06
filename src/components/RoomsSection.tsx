import { ArrowRight, BedDouble, Users } from 'lucide-react';
import { formatPkr, ROOMS, type RoomCategory } from '../data/hotelData';

interface RoomsSectionProps {
  onSelectRoomDetails: (room: RoomCategory) => void;
  onBookRoom: (room: RoomCategory) => void;
  onViewAllRooms: () => void;
}

export function RoomsSection({
  onSelectRoomDetails,
  onBookRoom,
  onViewAllRooms,
}: RoomsSectionProps) {
  return (
    <section
      id="rooms"
      className="bg-[#FAF7F1] py-20 lg:py-24 border-b border-[#EAE2D3]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          {/* Editorial Intro Column */}
          <div className="lg:col-span-3 lg:sticky lg:top-28">
            <div className="flex items-center gap-2.5 text-xs tracking-[0.2em] uppercase text-[#9E7B3B] font-semibold mb-3">
              <span className="w-6 h-[1px] bg-[#B89047]" aria-hidden="true" />
              <span>Our Rooms</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0E2A1F] leading-[1.12] mb-4 text-balance">
              Elegant Stays, Unmatched Comfort
            </h2>

            <p className="text-sm sm:text-base text-[#516058] leading-relaxed mb-7">
              Indulge in thoughtfully appointed rooms and suites with bespoke
              walnut furnishings, quiet balconies, and serene views of Islamabad.
            </p>

            <button
              type="button"
              onClick={onViewAllRooms}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#B89047] text-[#0E2A1F] text-sm font-semibold hover:bg-[#0E2A1F] hover:text-[#FAF7F1] hover:border-[#0E2A1F] transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B89047]"
            >
              <span>View All Rooms</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <p className="mt-4 text-xs text-[#6A756E]">
              Sample starting rates in PKR · Breakfast included
            </p>
          </div>

          {/* 3-Card Room Grid */}
          <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-3 gap-6">
            {ROOMS.map((room) => (
              <article
                key={room.id}
                className="group bg-white rounded-2xl border border-[#E6DFCF] overflow-hidden flex flex-col transition-shadow duration-300 hover:shadow-[0_18px_40px_rgba(14,42,31,0.09)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#E9E2D2]">
                  <img
                    src={room.image}
                    alt={`${room.name} at Serene Hotel Islamabad`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0B1E16]/85 via-[#0B1E16]/20 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4 text-[#FAF7F1]">
                    <h3 className="font-display text-2xl font-semibold leading-tight">
                      {room.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#E8C988] font-medium tabular-nums mt-0.5">
                      From {formatPkr(room.pricePerNightPkr)} / night
                    </p>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  {/* Unboxed Typographic Metadata */}
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#5B6860] mb-3 pb-3 border-b border-[#EFE9DB]">
                    <span className="inline-flex items-center gap-1.5">
                      <BedDouble
                        className="w-3.5 h-3.5 text-[#B89047]"
                        aria-hidden="true"
                      />
                      <span>{room.bedConfig}</span>
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1.5 tabular-nums">
                      <Users
                        className="w-3.5 h-3.5 text-[#B89047]"
                        aria-hidden="true"
                      />
                      <span>Up to {room.maxGuests} Guests</span>
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{room.sizeSqm} m²</span>
                  </div>

                  <p className="text-sm text-[#4A5850] leading-relaxed mb-5 flex-1">
                    {room.shortDescription}
                  </p>

                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => onSelectRoomDetails(room)}
                      className="px-3 py-2.5 rounded-lg border border-[#D8CEB8] text-[#16231D] text-xs font-semibold hover:bg-[#FAF7F1] transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E2A1F]"
                    >
                      View Details
                    </button>
                    <button
                      type="button"
                      onClick={() => onBookRoom(room)}
                      className="px-3 py-2.5 rounded-lg bg-[#0E2A1F] text-[#FAF7F1] text-xs font-semibold hover:bg-[#173D2E] transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A]"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
