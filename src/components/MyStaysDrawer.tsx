import { useEffect, useState } from 'react';
import {
  Calendar,
  LogOut,
  MessageSquare,
  Trash2,
  User as UserIcon,
  X,
} from 'lucide-react';
import { formatPkr } from '../data/hotelData';
import { useAuth } from '../contexts/AuthContext';
import {
  cancelDemoBooking,
  deleteDemoBooking,
  subscribeUserInquiries,
  updateDemoBookingNotes,
  type SavedBookingRecord,
  type SavedInquiryRecord,
} from '../lib/firebase';

interface MyStaysDrawerProps {
  open: boolean;
  onClose: () => void;
  bookings: SavedBookingRecord[];
  onOpenNewBooking: () => void;
}

export function MyStaysDrawer({
  open,
  onClose,
  bookings,
  onOpenNewBooking,
}: MyStaysDrawerProps) {
  const { user, signIn, signOut, isSigningIn, authError } = useAuth();
  const [inquiries, setInquiries] = useState<SavedInquiryRecord[]>([]);
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState('');
  const [busyId, setBusyId] = useState<string | null>(null);

  useEffect(() => {
    if (!open || !user) {
      setInquiries([]);
      return;
    }
    const unsub = subscribeUserInquiries(user.uid, setInquiries);
    return unsub;
  }, [open, user]);

  if (!open) return null;

  const handleSaveNotes = async (bookingId: string) => {
    setBusyId(bookingId);
    try {
      await updateDemoBookingNotes(bookingId, noteDraft);
      setEditingNoteId(null);
    } finally {
      setBusyId(null);
    }
  };

  const handleCancel = async (bookingId: string) => {
    setBusyId(bookingId);
    try {
      await cancelDemoBooking(bookingId);
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (bookingId: string) => {
    setBusyId(bookingId);
    try {
      await deleteDemoBooking(bookingId);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Guest Portal and Saved Demo Requests"
      className="fixed inset-0 z-50 bg-[#08150F]/70 backdrop-blur-sm flex justify-end"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-[#FAF7F1] h-full shadow-2xl border-l border-[#E2D9C5] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#0E2A1F] text-[#FAF7F1] px-6 py-5 flex items-center justify-between">
          <div>
            <p className="text-xs tracking-[0.18em] uppercase text-[#E1BF7D] font-medium">
              Serene Hotel Islamabad
            </p>
            <h2 className="font-display text-2xl font-semibold">
              Guest Portal · My Stays
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Guest Portal"
            className="w-10 h-10 rounded-full border border-white/20 text-white hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Account Card */}
          <div className="bg-white border border-[#E5DEC9] rounded-xl p-5">
            {user ? (
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  {user.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt={user.displayName || 'Guest'}
                      referrerPolicy="no-referrer"
                      className="w-11 h-11 rounded-full object-cover border border-[#D4AF6A]"
                    />
                  ) : (
                    <div className="w-11 h-11 rounded-full bg-[#0E2A1F] text-[#E1BF7D] flex items-center justify-center shrink-0">
                      <UserIcon className="w-5 h-5" aria-hidden="true" />
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#16231D] truncate">
                      {user.displayName || 'Serene Guest'}
                    </p>
                    <p className="text-xs text-[#5B6860] truncate">
                      {user.email}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => void signOut()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#DCD3BE] text-xs font-semibold text-[#16231D] hover:bg-[#FAF7F1] transition-colors cursor-pointer shrink-0"
                >
                  <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Sign Out</span>
                </button>
              </div>
            ) : (
              <div>
                <h3 className="font-display text-xl font-semibold text-[#0E2A1F] mb-1">
                  Sign in with Google
                </h3>
                <p className="text-xs text-[#516058] leading-relaxed mb-4">
                  Access your saved demo booking requests and concierge
                  inquiries across sessions with Google Sign-In.
                </p>
                {authError && (
                  <p className="text-xs text-red-700 mb-3">{authError}</p>
                )}
                <button
                  type="button"
                  onClick={() => void signIn()}
                  disabled={isSigningIn}
                  className="w-full py-3 rounded-full bg-[#0E2A1F] text-[#FAF7F1] text-sm font-semibold hover:bg-[#173D2E] transition-colors cursor-pointer disabled:opacity-60"
                >
                  {isSigningIn ? 'Connecting Google...' : 'Continue with Google'}
                </button>
              </div>
            )}
          </div>

          {/* Demo Bookings List */}
          {user && (
            <>
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9E7B3B]">
                    Demo Reservation Requests ({bookings.length})
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenNewBooking();
                    }}
                    className="text-xs font-semibold text-[#0E2A1F] underline underline-offset-4 cursor-pointer"
                  >
                    + New Request
                  </button>
                </div>

                {bookings.length === 0 ? (
                  <div className="bg-white border border-[#E5DEC9] rounded-xl p-6 text-center">
                    <Calendar
                      className="w-6 h-6 text-[#B89047] mx-auto mb-2"
                      aria-hidden="true"
                    />
                    <p className="text-sm font-medium text-[#16231D] mb-1">
                      No saved demo requests yet
                    </p>
                    <p className="text-xs text-[#5B6860] mb-4">
                      Use Check Availability to save a sample itinerary to your
                      account.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenNewBooking();
                      }}
                      className="px-5 py-2 rounded-full bg-[#0E2A1F] text-[#FAF7F1] text-xs font-semibold hover:bg-[#173D2E] cursor-pointer"
                    >
                      Plan a Demo Stay
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {bookings.map((b) => {
                      const isCancelled = b.status === 'cancelled';
                      const isEditing = editingNoteId === b.id;
                      return (
                        <div
                          key={b.id}
                          className="bg-white border border-[#E5DEC9] rounded-xl p-4 space-y-3"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h4 className="font-display text-xl font-semibold text-[#0E2A1F]">
                                {b.roomsCount} × {b.roomName}
                              </h4>
                              <p className="text-xs text-[#5B6860] tabular-nums">
                                {b.checkIn} → {b.checkOut} · {b.nights} nights ·{' '}
                                {b.guests} guests
                              </p>
                            </div>
                            <span
                              className={`text-xs font-semibold ${
                                isCancelled ? 'text-[#7D3A3A]' : 'text-[#0E2A1F]'
                              }`}
                            >
                              {isCancelled ? 'Cancelled' : 'Demo Request'}
                            </span>
                          </div>

                          <div className="flex items-center justify-between text-xs pt-2 border-t border-[#F0EAE0] tabular-nums">
                            <span className="text-[#5B6860]">
                              Estimated Sample Total
                            </span>
                            <span className="font-semibold text-[#16231D]">
                              {formatPkr(b.estimatedTotalPkr)}
                            </span>
                          </div>

                          {isEditing ? (
                            <div className="space-y-2">
                              <input
                                type="text"
                                maxLength={500}
                                value={noteDraft}
                                onChange={(e) => setNoteDraft(e.target.value)}
                                placeholder="Update special requests..."
                                className="w-full px-3 py-2 rounded-lg border border-[#DCD3BE] text-xs"
                              />
                              <div className="flex gap-2">
                                <button
                                  type="button"
                                  disabled={busyId === b.id}
                                  onClick={() => void handleSaveNotes(b.id)}
                                  className="px-3 py-1.5 rounded-lg bg-[#0E2A1F] text-white text-xs font-semibold cursor-pointer"
                                >
                                  Save Note
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setEditingNoteId(null)}
                                  className="px-3 py-1.5 rounded-lg border border-[#DCD3BE] text-xs cursor-pointer"
                                >
                                  Cancel
                                </button>
                              </div>
                            </div>
                          ) : (
                            b.specialRequests && (
                              <p className="text-xs text-[#516058]">
                                Note: {b.specialRequests}
                              </p>
                            )
                          )}

                          <div className="flex items-center justify-between gap-2 pt-1">
                            {!isCancelled && !isEditing && (
                              <div className="flex items-center gap-3">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEditingNoteId(b.id);
                                    setNoteDraft(b.specialRequests || '');
                                  }}
                                  className="text-xs font-medium text-[#0E2A1F] hover:underline cursor-pointer"
                                >
                                  Edit Note
                                </button>
                                <button
                                  type="button"
                                  disabled={busyId === b.id}
                                  onClick={() => void handleCancel(b.id)}
                                  className="text-xs font-medium text-[#7D3A3A] hover:underline cursor-pointer"
                                >
                                  Cancel Request
                                </button>
                              </div>
                            )}
                            <button
                              type="button"
                              disabled={busyId === b.id}
                              onClick={() => void handleDelete(b.id)}
                              aria-label="Remove booking record"
                              className="ml-auto text-xs text-[#6A756E] hover:text-red-700 inline-flex items-center gap-1 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Remove</span>
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Saved Concierge Inquiries */}
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9E7B3B] mb-3">
                  Concierge Inquiries ({inquiries.length})
                </h3>
                {inquiries.length === 0 ? (
                  <p className="text-xs text-[#5B6860] flex items-center gap-2 bg-white border border-[#E5DEC9] rounded-xl p-4">
                    <MessageSquare className="w-4 h-4 text-[#B89047]" aria-hidden="true" />
                    <span>No concierge messages submitted yet.</span>
                  </p>
                ) : (
                  <div className="space-y-2.5">
                    {inquiries.map((inq) => (
                      <div
                        key={inq.id}
                        className="bg-white border border-[#E5DEC9] rounded-xl p-4"
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <p className="text-sm font-semibold text-[#16231D]">
                            {inq.subject}
                          </p>
                          <span className="text-xs text-[#0E2A1F] font-medium">
                            Received
                          </span>
                        </div>
                        <p className="text-xs text-[#516058] line-clamp-2">
                          {inq.message}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
