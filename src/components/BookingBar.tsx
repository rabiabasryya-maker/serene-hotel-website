import { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BedDouble,
  Calendar,
  Users,
} from 'lucide-react';

export interface BookingSearchCriteria {
  checkIn: string;
  checkOut: string;
  guests: number;
  roomsCount: number;
}

interface BookingBarProps {
  initialCriteria: BookingSearchCriteria;
  onCheckAvailability: (criteria: BookingSearchCriteria) => void;
  onOpenMyStays: () => void;
}

export function BookingBar({
  initialCriteria,
  onCheckAvailability,
  onOpenMyStays,
}: BookingBarProps) {
  const [checkIn, setCheckIn] = useState(initialCriteria.checkIn);
  const [checkOut, setCheckOut] = useState(initialCriteria.checkOut);
  const [guests, setGuests] = useState(initialCriteria.guests);
  const [roomsCount, setRoomsCount] = useState(initialCriteria.roomsCount);
  const [error, setError] = useState<string | null>(null);

  const todayIso = new Date().toISOString().split('T')[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!checkIn || !checkOut) {
      setError('Please select both check-in and check-out dates.');
      return;
    }

    if (checkIn < todayIso) {
      setError('Check-in date cannot be in the past.');
      return;
    }

    if (checkOut <= checkIn) {
      setError('Check-out date must be at least one night after check-in.');
      return;
    }

    const diffDays = Math.round(
      (new Date(checkOut).getTime() - new Date(checkIn).getTime()) /
        (1000 * 60 * 60 * 24)
    );
    if (diffDays > 30) {
      setError('Online demo requests support stays up to 30 nights.');
      return;
    }

    onCheckAvailability({
      checkIn,
      checkOut,
      guests,
      roomsCount,
    });
  };

  return (
    <div className="relative z-20 max-w-6xl mx-auto px-5 sm:px-8 -mt-14 sm:-mt-16">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="bg-white rounded-2xl border border-[#E6DFCF] shadow-[0_22px_50px_rgba(14,42,31,0.12)] p-4 sm:p-5"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-center">
          {/* Check-in */}
          <div className="lg:col-span-3 flex items-start gap-3 px-3 py-2 rounded-xl hover:bg-[#FAF7F1] transition-colors lg:border-r lg:border-[#ECE5D5]">
            <Calendar
              className="w-5 h-5 text-[#B89047] mt-1 shrink-0"
              aria-hidden="true"
            />
            <div className="flex-1 min-w-0">
              <label
                htmlFor="booking-checkin"
                className="block text-xs font-medium text-[#6A756E] mb-0.5"
              >
                Check In
              </label>
              <input
                id="booking-checkin"
                type="date"
                min={todayIso}
                value={checkIn}
                onChange={(e) => {
                  const nextIn = e.target.value;
                  setCheckIn(nextIn);
                  setError(null);
                  if (checkOut <= nextIn && nextIn) {
                    const nextDate = new Date(nextIn);
                    nextDate.setDate(nextDate.getDate() + 1);
                    setCheckOut(nextDate.toISOString().split('T')[0]);
                  }
                }}
                className="w-full bg-transparent text-sm font-semibold text-[#16231D] tabular-nums focus:outline-none cursor-pointer"
              />
            </div>
          </div>

          {/* Check-out */}
          <div className="lg:col-span-3 flex items-start gap-3 px-3 py-2 rounded-xl hover:bg-[#FAF7F1] transition-colors lg:border-r lg:border-[#ECE5D5]">
            <Calendar
              className="w-5 h-5 text-[#B89047] mt-1 shrink-0"
              aria-hidden="true"
            />
            <div className="flex-1 min-w-0">
              <label
                htmlFor="booking-checkout"
                className="block text-xs font-medium text-[#6A756E] mb-0.5"
              >
                Check Out
              </label>
              <input
                id="booking-checkout"
                type="date"
                min={checkIn || todayIso}
                value={checkOut}
                onChange={(e) => {
                  setCheckOut(e.target.value);
                  setError(null);
                }}
                className="w-full bg-transparent text-sm font-semibold text-[#16231D] tabular-nums focus:outline-none cursor-pointer"
              />
            </div>
          </div>

          {/* Guests */}
          <div className="lg:col-span-2 flex items-start gap-3 px-3 py-2 rounded-xl hover:bg-[#FAF7F1] transition-colors lg:border-r lg:border-[#ECE5D5]">
            <Users
              className="w-5 h-5 text-[#B89047] mt-1 shrink-0"
              aria-hidden="true"
            />
            <div className="flex-1 min-w-0">
              <label
                htmlFor="booking-guests"
                className="block text-xs font-medium text-[#6A756E] mb-0.5"
              >
                Guests
              </label>
              <select
                id="booking-guests"
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full bg-transparent text-sm font-semibold text-[#16231D] tabular-nums focus:outline-none cursor-pointer"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? 'Adult' : 'Adults'}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Rooms */}
          <div className="lg:col-span-2 flex items-start gap-3 px-3 py-2 rounded-xl hover:bg-[#FAF7F1] transition-colors">
            <BedDouble
              className="w-5 h-5 text-[#B89047] mt-1 shrink-0"
              aria-hidden="true"
            />
            <div className="flex-1 min-w-0">
              <label
                htmlFor="booking-rooms"
                className="block text-xs font-medium text-[#6A756E] mb-0.5"
              >
                Rooms
              </label>
              <select
                id="booking-rooms"
                value={roomsCount}
                onChange={(e) => setRoomsCount(Number(e.target.value))}
                className="w-full bg-transparent text-sm font-semibold text-[#16231D] tabular-nums focus:outline-none cursor-pointer"
              >
                {[1, 2, 3, 4].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? 'Room' : 'Rooms'}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Submit */}
          <div className="lg:col-span-2">
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#0E2A1F] text-[#FAF7F1] text-sm font-semibold hover:bg-[#173D2E] transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A]"
            >
              <span>Check Availability</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Validation Error or Quiet Demo Disclaimer */}
        <div className="mt-3 pt-2.5 border-t border-[#F0EAE0] flex flex-wrap items-center justify-between gap-2 px-2 text-xs">
          {error ? (
            <p
              role="alert"
              className="flex items-center gap-1.5 text-red-700 font-medium"
            >
              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </p>
          ) : (
            <p className="text-[#5B6860]">
              Demo availability experience · Sample PKR rates · No live charges
            </p>
          )}
          <button
            type="button"
            onClick={onOpenMyStays}
            className="text-[#0E2A1F] font-medium hover:text-[#9E7B3B] underline underline-offset-4 transition-colors cursor-pointer"
          >
            Manage saved demo requests
          </button>
        </div>
      </form>
    </div>
  );
}
