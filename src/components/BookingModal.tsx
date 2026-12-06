import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Info,
  Users,
  X,
} from 'lucide-react';
import { formatPkr, ROOMS, type RoomCategory } from '../data/hotelData';
import type { BookingSearchCriteria } from './BookingBar';
import { useAuth } from '../contexts/AuthContext';
import { createDemoBooking } from '../lib/firebase';

interface BookingModalProps {
  open: boolean;
  initialCriteria: BookingSearchCriteria;
  initialRoom: RoomCategory | null;
  onClose: () => void;
  onOpenMyStays: () => void;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function BookingModal({
  open,
  initialCriteria,
  initialRoom,
  onClose,
  onOpenMyStays,
}: BookingModalProps) {
  const { user, signIn, isSigningIn } = useAuth();

  const [checkIn, setCheckIn] = useState(initialCriteria.checkIn);
  const [checkOut, setCheckOut] = useState(initialCriteria.checkOut);
  const [guests, setGuests] = useState(initialCriteria.guests);
  const [roomsCount, setRoomsCount] = useState(initialCriteria.roomsCount);
  const [selectedRoomId, setSelectedRoomId] = useState<RoomCategory['id']>(
    initialRoom?.id || 'deluxe-room'
  );

  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [createdBookingId, setCreatedBookingId] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setCheckIn(initialCriteria.checkIn);
    setCheckOut(initialCriteria.checkOut);
    setGuests(initialCriteria.guests);
    setRoomsCount(initialCriteria.roomsCount);
    setSelectedRoomId(initialRoom?.id || 'deluxe-room');
    setError(null);
    setCreatedBookingId(null);
  }, [open, initialCriteria, initialRoom]);

  useEffect(() => {
    if (user) {
      setGuestName((prev) => prev || user.displayName || '');
      setGuestEmail((prev) => prev || user.email || '');
    }
  }, [user]);

  const todayIso = new Date().toISOString().split('T')[0];

  const nights = useMemo(() => {
    if (!checkIn || !checkOut || checkOut <= checkIn) return 0;
    return Math.round(
      (new Date(checkOut).getTime() - new Date(checkIn).getTime()) /
        (1000 * 60 * 60 * 24)
    );
  }, [checkIn, checkOut]);

  const selectedRoom =
    ROOMS.find((r) => r.id === selectedRoomId) || ROOMS[0];

  const estimatedTotal =
    nights > 0 ? nights * roomsCount * selectedRoom.pricePerNightPkr : 0;

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!checkIn || !checkOut || checkIn < todayIso || checkOut <= checkIn) {
      setError('Please choose valid check-in and check-out dates.');
      return;
    }
    if (nights < 1 || nights > 30) {
      setError('Demo stays must be between 1 and 30 nights.');
      return;
    }
    if (guests > selectedRoom.maxGuests * roomsCount) {
      setError(
        `${roomsCount} × ${selectedRoom.name} accommodates up to ${
          selectedRoom.maxGuests * roomsCount
        } guests. Please add another room or select a larger suite.`
      );
      return;
    }
    if (guestName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!EMAIL_REGEX.test(guestEmail.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (guestPhone.trim().length < 6) {
      setError('Please enter a valid contact phone number.');
      return;
    }

    let activeUser = user;
    if (!activeUser) {
      activeUser = await signIn();
      if (!activeUser) {
        setError(
          'Google Sign-In is required to save your demo reservation request.'
        );
        return;
      }
    }

    setSubmitting(true);
    try {
      const id = await createDemoBooking(activeUser.uid, {
        guestName,
        guestEmail,
        guestPhone,
        roomId: selectedRoom.id,
        roomName: selectedRoom.name,
        checkIn,
        checkOut,
        nights,
        guests,
        roomsCount,
        pricePerNightPkr: selectedRoom.pricePerNightPkr,
        estimatedTotalPkr: estimatedTotal,
        specialRequests,
      });
      setCreatedBookingId(id);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Could not save demo reservation request.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Demo Availability and Reservation Request"
      className="fixed inset-0 z-50 bg-[#08150F]/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative max-w-3xl w-full bg-[#FAF7F1] border border-[#E2D9C5] rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="bg-[#0E2A1F] text-[#FAF7F1] px-6 py-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs tracking-[0.18em] uppercase text-[#E1BF7D] font-medium">
              Serene Hotel Islamabad · Demo Booking Experience
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold">
              Check Room Availability
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking modal"
            className="w-10 h-10 rounded-full border border-white/20 text-[#FAF7F1] hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Honest Demo Notice */}
        <div className="bg-[#EFE7D5] border-b border-[#E2D6BC] px-6 py-3 flex items-start gap-2.5 text-xs text-[#3C4941]">
          <Info className="w-4 h-4 text-[#9E7B3B] mt-0.5 shrink-0" aria-hidden="true" />
          <p>
            <strong>Demo Reservation Mode:</strong> No live hotel property
            management system is connected and no payment is processed. Requests
            are saved privately to your account in Firestore as{' '}
            <span className="font-semibold">demo requests</span>, not confirmed
            reservations.
          </p>
        </div>

        {createdBookingId ? (
          <div className="p-8 text-center">
            <div className="w-14 h-14 rounded-full bg-[#EAF4EE] border border-[#B8D7C4] text-[#0E2A1F] flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
            </div>
            <h3 className="font-display text-3xl font-semibold text-[#0E2A1F] mb-2">
              Demo Request Saved
            </h3>
            <p className="text-sm text-[#516058] max-w-md mx-auto mb-6">
              Your demo stay request for{' '}
              <strong>
                {roomsCount} × {selectedRoom.name}
              </strong>{' '}
              ({checkIn} to {checkOut}) has been stored in your Guest Portal.
              This is a sample request and does not hold real hotel inventory.
            </p>

            <div className="max-w-md mx-auto bg-white border border-[#E5DEC9] rounded-xl p-4 text-left text-xs space-y-2 mb-6 tabular-nums">
              <div className="flex justify-between">
                <span className="text-[#5B6860]">Demo Reference</span>
                <span className="font-mono font-semibold text-[#16231D]">
                  {createdBookingId.slice(0, 10).toUpperCase()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#5B6860]">Stay Window</span>
                <span className="font-semibold text-[#16231D]">
                  {checkIn} → {checkOut} ({nights} nights)
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#5B6860]">Estimated Sample Total</span>
                <span className="font-semibold text-[#0E2A1F]">
                  {formatPkr(estimatedTotal)}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenMyStays();
                }}
                className="px-6 py-3 rounded-full bg-[#0E2A1F] text-[#FAF7F1] text-sm font-semibold hover:bg-[#173D2E] transition-colors cursor-pointer"
              >
                View in My Stays
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-3 rounded-full border border-[#D4C9B1] text-[#16231D] text-sm font-semibold hover:bg-white transition-colors cursor-pointer"
              >
                Return to Website
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="p-6 space-y-6">
            {/* Dates & Party Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white border border-[#E5DEC9] rounded-xl p-4">
              <div>
                <label
                  htmlFor="modal-checkin"
                  className="block text-xs font-medium text-[#5B6860] mb-1"
                >
                  Check In
                </label>
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#B89047] shrink-0" aria-hidden="true" />
                  <input
                    id="modal-checkin"
                    type="date"
                    min={todayIso}
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full text-xs sm:text-sm font-semibold text-[#16231D] tabular-nums focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="modal-checkout"
                  className="block text-xs font-medium text-[#5B6860] mb-1"
                >
                  Check Out
                </label>
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#B89047] shrink-0" aria-hidden="true" />
                  <input
                    id="modal-checkout"
                    type="date"
                    min={checkIn || todayIso}
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full text-xs sm:text-sm font-semibold text-[#16231D] tabular-nums focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="modal-guests"
                  className="block text-xs font-medium text-[#5B6860] mb-1"
                >
                  Guests
                </label>
                <div className="flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-[#B89047] shrink-0" aria-hidden="true" />
                  <select
                    id="modal-guests"
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="w-full bg-transparent text-xs sm:text-sm font-semibold text-[#16231D] tabular-nums focus:outline-none"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="modal-rooms"
                  className="block text-xs font-medium text-[#5B6860] mb-1"
                >
                  Rooms
                </label>
                <select
                  id="modal-rooms"
                  value={roomsCount}
                  onChange={(e) => setRoomsCount(Number(e.target.value))}
                  className="w-full bg-transparent text-xs sm:text-sm font-semibold text-[#16231D] tabular-nums focus:outline-none"
                >
                  {[1, 2, 3, 4].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? 'Room' : 'Rooms'}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Room Selection List */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#9E7B3B] mb-2.5">
                Select Room Category (Sample Availability)
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {ROOMS.map((room) => {
                  const selected = room.id === selectedRoomId;
                  const capacityOk = guests <= room.maxGuests * roomsCount;
                  return (
                    <button
                      key={room.id}
                      type="button"
                      onClick={() => setSelectedRoomId(room.id)}
                      className={`text-left rounded-xl border p-3 transition-all cursor-pointer ${
                        selected
                          ? 'bg-white border-[#0E2A1F] ring-1 ring-[#0E2A1F] shadow-sm'
                          : 'bg-white/70 border-[#E5DEC9] hover:border-[#B89047]'
                      }`}
                    >
                      <div className="aspect-[16/10] rounded-lg overflow-hidden mb-2.5 bg-[#E6DFCF]">
                        <img
                          src={room.image}
                          alt={room.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <p className="font-display text-lg font-semibold text-[#0E2A1F] leading-tight">
                        {room.name}
                      </p>
                      <p className="text-xs font-semibold text-[#9E7B3B] tabular-nums mt-0.5">
                        {formatPkr(room.pricePerNightPkr)} / night
                      </p>
                      <p className="text-[11px] text-[#5B6860] mt-1">
                        {room.bedConfig} · Max {room.maxGuests * roomsCount} guests
                      </p>
                      {!capacityOk && (
                        <p className="text-[11px] text-amber-800 font-medium mt-1">
                          Needs {Math.ceil(guests / room.maxGuests)} rooms for{' '}
                          {guests} guests
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Guest Contact Details */}
            <div className="bg-white border border-[#E5DEC9] rounded-xl p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-xl font-semibold text-[#0E2A1F]">
                  Guest Information
                </h3>
                {user ? (
                  <span className="text-xs text-[#0E2A1F] font-medium">
                    Signed in as {user.email}
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => void signIn()}
                    disabled={isSigningIn}
                    className="text-xs font-semibold text-[#0E2A1F] underline underline-offset-4 hover:text-[#9E7B3B] cursor-pointer"
                  >
                    {isSigningIn ? 'Signing in...' : 'Sign in with Google'}
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label
                    htmlFor="booking-guest-name"
                    className="block text-xs font-medium text-[#516058] mb-1"
                  >
                    Full Name
                  </label>
                  <input
                    id="booking-guest-name"
                    type="text"
                    maxLength={100}
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Guest full name"
                    className="w-full px-3 py-2 rounded-lg border border-[#DCD3BE] text-sm text-[#16231D] focus:outline-none focus:border-[#0E2A1F]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-guest-email"
                    className="block text-xs font-medium text-[#516058] mb-1"
                  >
                    Email Address
                  </label>
                  <input
                    id="booking-guest-email"
                    type="email"
                    maxLength={150}
                    value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                    placeholder="guest@example.com"
                    className="w-full px-3 py-2 rounded-lg border border-[#DCD3BE] text-sm text-[#16231D] focus:outline-none focus:border-[#0E2A1F]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-guest-phone"
                    className="block text-xs font-medium text-[#516058] mb-1"
                  >
                    Phone Number
                  </label>
                  <input
                    id="booking-guest-phone"
                    type="tel"
                    maxLength={30}
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                    placeholder="+92 300 0000000"
                    className="w-full px-3 py-2 rounded-lg border border-[#DCD3BE] text-sm text-[#16231D] focus:outline-none focus:border-[#0E2A1F]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-special-requests"
                  className="block text-xs font-medium text-[#516058] mb-1"
                >
                  Special Requests (Optional)
                </label>
                <input
                  id="booking-special-requests"
                  type="text"
                  maxLength={500}
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  placeholder="Early check-in, airport pickup, high floor..."
                  className="w-full px-3 py-2 rounded-lg border border-[#DCD3BE] text-sm text-[#16231D] focus:outline-none focus:border-[#0E2A1F]"
                />
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="flex items-center gap-2 text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-2.5"
              >
                <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}

            {/* Total Summary & Submit */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-[#E5DEC9]">
              <div className="tabular-nums">
                <p className="text-xs text-[#5B6860]">
                  Estimated Sample Stay ({nights || 0}{' '}
                  {nights === 1 ? 'night' : 'nights'} · {roomsCount}{' '}
                  {roomsCount === 1 ? 'room' : 'rooms'})
                </p>
                <p className="font-display text-2xl font-semibold text-[#0E2A1F]">
                  {formatPkr(estimatedTotal)}
                </p>
              </div>

              <button
                type="submit"
                disabled={submitting || isSigningIn}
                className="px-7 py-3.5 rounded-full bg-[#0E2A1F] text-[#FAF7F1] text-sm font-semibold hover:bg-[#173D2E] transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap"
              >
                {submitting
                  ? 'Saving Demo Request...'
                  : user
                    ? 'Submit Demo Request'
                    : 'Sign In with Google & Submit'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
