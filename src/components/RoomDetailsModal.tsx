import { ArrowRight, BedDouble, Check, Maximize2, Users, X } from 'lucide-react';
import { formatPkr, type RoomCategory } from '../data/hotelData';

interface RoomDetailsModalProps {
  room: RoomCategory | null;
  onClose: () => void;
  onBookRoom: (room: RoomCategory) => void;
}

export function RoomDetailsModal({
  room,
  onClose,
  onBookRoom,
}: RoomDetailsModalProps) {
  if (!room) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={room.name}
      className="fixed inset-0 z-50 bg-[#08150F]/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative max-w-2xl w-full bg-[#FAF7F1] border border-[#E2D9C5] rounded-2xl overflow-hidden shadow-2xl my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/10] bg-[#E8E0CF]">
          <img
            src={room.image}
            alt={room.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close room details"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#08150F]/75 border border-white/25 text-white flex items-center justify-center hover:bg-[#D4AF6A] hover:text-[#0E2A1F] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#08150F]/80 via-transparent to-transparent"
          />
          <div className="absolute inset-x-0 bottom-0 p-6 text-[#FAF7F1]">
            <p className="text-xs text-[#E1BF7D] font-medium mb-1">
              {room.viewLabel}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold">
              {room.name}
            </h2>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-4 text-xs text-[#516058] pb-4 mb-5 border-b border-[#E5DEC9] tabular-nums">
            <span className="inline-flex items-center gap-1.5">
              <BedDouble className="w-4 h-4 text-[#B89047]" aria-hidden="true" />
              <span>{room.bedConfig}</span>
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5">
              <Users className="w-4 h-4 text-[#B89047]" aria-hidden="true" />
              <span>Up to {room.maxGuests} Guests</span>
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5">
              <Maximize2 className="w-4 h-4 text-[#B89047]" aria-hidden="true" />
              <span>{room.sizeSqm} m²</span>
            </span>
          </div>

          <p className="text-sm sm:text-base text-[#36443C] leading-relaxed mb-6">
            {room.fullDescription}
          </p>

          <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9E7B3B] mb-3">
            Included Suite Privileges
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-7">
            {room.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-xs sm:text-sm text-[#16231D]"
              >
                <Check
                  className="w-4 h-4 text-[#B89047] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#E5DEC9]">
            <div className="tabular-nums">
              <p className="text-xs text-[#5B6860]">Sample Nightly Rate</p>
              <p className="font-display text-2xl font-semibold text-[#0E2A1F]">
                From {formatPkr(room.pricePerNightPkr)} / night
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onBookRoom(room);
              }}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#0E2A1F] text-[#FAF7F1] text-sm font-semibold hover:bg-[#173D2E] transition-colors cursor-pointer"
            >
              <span>Book This Room</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
