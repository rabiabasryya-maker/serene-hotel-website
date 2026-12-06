import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  PenLine,
  Quote,
  Star,
  Trash2,
} from 'lucide-react';
import {
  SAMPLE_TESTIMONIALS,
  type SampleTestimonial,
} from '../data/hotelData';
import {
  createGuestReview,
  deleteGuestReview,
  subscribeGuestReviews,
  type RoomDisplayName,
  type SavedReviewRecord,
} from '../lib/firebase';
import { useAuth } from '../contexts/AuthContext';

type DisplayReview =
  | (SampleTestimonial & { kind: 'sample' })
  | (SavedReviewRecord & { kind: 'verified'; isSample: false });

export function TestimonialsSection() {
  const { user, signIn, isSigningIn } = useAuth();
  const [liveReviews, setLiveReviews] = useState<SavedReviewRecord[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [composerOpen, setComposerOpen] = useState(false);

  const [authorName, setAuthorName] = useState('');
  const [authorOrigin, setAuthorOrigin] = useState('');
  const [stayRoom, setStayRoom] = useState<RoomDisplayName>('Deluxe Room');
  const [rating, setRating] = useState(5);
  const [quote, setQuote] = useState('');
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const unsubscribe = subscribeGuestReviews((items) => {
      setLiveReviews(items);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (user && !authorName) {
      setAuthorName(user.displayName || '');
    }
  }, [user, authorName]);

  const combinedReviews: DisplayReview[] = [
    ...liveReviews.map((r) => ({ ...r, kind: 'verified' as const, isSample: false as const })),
    ...SAMPLE_TESTIMONIALS.map((s) => ({ ...s, kind: 'sample' as const })),
  ];

  const safeIndex = activeIndex % combinedReviews.length;
  const current = combinedReviews[safeIndex];

  const getInitials = (name: string) =>
    name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || '')
      .join('');

  const handlePublishReview = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (!user) {
      await signIn();
      return;
    }

    if (authorName.trim().length < 2) {
      setSubmitError('Please enter your display name (at least 2 characters).');
      return;
    }
    if (authorOrigin.trim().length < 2) {
      setSubmitError('Please share your city or travel purpose.');
      return;
    }
    if (quote.trim().length < 10) {
      setSubmitError('Please write at least 10 characters for your review.');
      return;
    }

    setSubmitting(true);
    try {
      await createGuestReview(user.uid, {
        authorName,
        authorOrigin,
        stayRoom,
        rating,
        quote,
      });
      setQuote('');
      setAuthorOrigin('');
      setComposerOpen(false);
      setActiveIndex(0);
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : 'Could not publish review.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="bg-[#FAF7F1] py-20 lg:py-24 border-b border-[#EAE2D3]">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2.5 text-xs tracking-[0.22em] uppercase text-[#9E7B3B] font-semibold mb-3">
              <span className="w-6 h-[1px] bg-[#B89047]" aria-hidden="true" />
              <span>Guest Impressions</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0E2A1F] leading-[1.12] text-balance">
              Voices of Serenity
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setComposerOpen((prev) => !prev)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#D4C9B1] text-xs font-semibold text-[#0E2A1F] hover:bg-white transition-colors cursor-pointer self-start sm:self-auto"
          >
            <PenLine className="w-3.5 h-3.5 text-[#B89047]" aria-hidden="true" />
            <span>{composerOpen ? 'Close Review Form' : 'Leave a Guest Review'}</span>
          </button>
        </div>

        {/* Verified Guest Review Composer */}
        {composerOpen && (
          <form
            onSubmit={handlePublishReview}
            className="bg-white border border-[#E5DEC9] rounded-2xl p-6 mb-8 shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-[#F0EAE0]">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#0E2A1F]">
                  Share Your Impressions
                </h3>
                <p className="text-xs text-[#5B6860]">
                  Reviews are stored in Firestore without exposing your email address.
                </p>
              </div>
              {!user && (
                <button
                  type="button"
                  onClick={() => void signIn()}
                  disabled={isSigningIn}
                  className="px-4 py-2 rounded-lg bg-[#0E2A1F] text-[#FAF7F1] text-xs font-semibold hover:bg-[#173D2E] transition-colors cursor-pointer disabled:opacity-60"
                >
                  {isSigningIn ? 'Signing in...' : 'Sign in with Google to Post'}
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
              <div>
                <label
                  htmlFor="review-name"
                  className="block text-xs font-medium text-[#516058] mb-1"
                >
                  Display Name
                </label>
                <input
                  id="review-name"
                  type="text"
                  maxLength={80}
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder="e.g. Nadia Rahman"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCD3BE] bg-[#FAF7F1]/60 text-sm text-[#16231D] focus:outline-none focus:border-[#0E2A1F]"
                />
              </div>

              <div>
                <label
                  htmlFor="review-origin"
                  className="block text-xs font-medium text-[#516058] mb-1"
                >
                  City / Occasion
                </label>
                <input
                  id="review-origin"
                  type="text"
                  maxLength={80}
                  value={authorOrigin}
                  onChange={(e) => setAuthorOrigin(e.target.value)}
                  placeholder="e.g. Islamabad · Family Retreat"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCD3BE] bg-[#FAF7F1]/60 text-sm text-[#16231D] focus:outline-none focus:border-[#0E2A1F]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="review-room"
                    className="block text-xs font-medium text-[#516058] mb-1"
                  >
                    Room Stayed
                  </label>
                  <select
                    id="review-room"
                    value={stayRoom}
                    onChange={(e) =>
                      setStayRoom(e.target.value as RoomDisplayName)
                    }
                    className="w-full px-3 py-2.5 rounded-lg border border-[#DCD3BE] bg-[#FAF7F1]/60 text-sm text-[#16231D] focus:outline-none focus:border-[#0E2A1F]"
                  >
                    <option value="Deluxe Room">Deluxe Room</option>
                    <option value="Executive Room">Executive Room</option>
                    <option value="Premier Suite">Premier Suite</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="review-rating"
                    className="block text-xs font-medium text-[#516058] mb-1"
                  >
                    Rating
                  </label>
                  <select
                    id="review-rating"
                    value={rating}
                    onChange={(e) => setRating(Number(e.target.value))}
                    className="w-full px-3 py-2.5 rounded-lg border border-[#DCD3BE] bg-[#FAF7F1]/60 text-sm text-[#16231D] tabular-nums focus:outline-none focus:border-[#0E2A1F]"
                  >
                    {[5, 4, 3, 2, 1].map((n) => (
                      <option key={n} value={n}>
                        {n} Stars
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="mb-4">
              <label
                htmlFor="review-quote"
                className="block text-xs font-medium text-[#516058] mb-1"
              >
                Your Review
              </label>
              <textarea
                id="review-quote"
                rows={3}
                maxLength={500}
                value={quote}
                onChange={(e) => setQuote(e.target.value)}
                placeholder="Tell future guests about your stay in Islamabad..."
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCD3BE] bg-[#FAF7F1]/60 text-sm text-[#16231D] focus:outline-none focus:border-[#0E2A1F]"
              />
            </div>

            {submitError && (
              <p role="alert" className="text-xs text-red-700 font-medium mb-3">
                {submitError}
              </p>
            )}

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={submitting}
                className="px-6 py-2.5 rounded-full bg-[#0E2A1F] text-[#FAF7F1] text-sm font-semibold hover:bg-[#173D2E] transition-colors cursor-pointer disabled:opacity-60"
              >
                {submitting
                  ? 'Publishing...'
                  : user
                    ? 'Publish Guest Review'
                    : 'Sign In & Publish'}
              </button>
            </div>
          </form>
        )}

        {/* Active Testimonial Slider Card */}
        <div className="bg-white border border-[#E5DEC9] rounded-2xl p-7 sm:p-10 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-1" aria-label={`${current.rating} out of 5 stars`}>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < current.rating
                      ? 'text-[#D4AF6A] fill-[#D4AF6A]'
                      : 'text-[#DFD7C4]'
                  }`}
                  aria-hidden="true"
                />
              ))}
              <span className="ml-2 text-xs font-medium text-[#6A756E]">
                {current.kind === 'sample'
                  ? 'Sample Guest Testimonial'
                  : 'Verified Guest Review'}
              </span>
            </div>

            <Quote className="w-7 h-7 text-[#D4AF6A]/45" aria-hidden="true" />
          </div>

          <blockquote className="font-display text-2xl sm:text-3xl font-medium text-[#0E2A1F] leading-snug mb-8">
            “{current.quote}”
          </blockquote>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#EFE9DB]">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-full bg-[#0E2A1F] text-[#E1BF7D] flex items-center justify-center font-display text-lg font-semibold shrink-0">
                {getInitials(current.authorName)}
              </div>
              <div>
                <p className="text-sm font-semibold text-[#16231D]">
                  {current.authorName}
                </p>
                <p className="text-xs text-[#5B6860]">
                  {current.authorOrigin} · {current.stayRoom}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {current.kind === 'verified' && user?.uid === current.userId && (
                <button
                  type="button"
                  onClick={() => void deleteGuestReview(current.id)}
                  aria-label="Delete your review"
                  className="w-10 h-10 rounded-full border border-[#E5DEC9] text-[#7D3A3A] hover:bg-red-50 flex items-center justify-center transition-colors cursor-pointer mr-1"
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                </button>
              )}

              <span className="text-xs text-[#6A756E] tabular-nums mr-2">
                {safeIndex + 1} / {combinedReviews.length}
              </span>

              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (safeIndex - 1 + combinedReviews.length) %
                      combinedReviews.length
                  )
                }
                aria-label="Previous testimonial"
                className="w-10 h-10 rounded-full border border-[#D8CEB8] text-[#0E2A1F] hover:bg-[#0E2A1F] hover:text-[#FAF7F1] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setActiveIndex((safeIndex + 1) % combinedReviews.length)
                }
                aria-label="Next testimonial"
                className="w-10 h-10 rounded-full border border-[#D8CEB8] text-[#0E2A1F] hover:bg-[#0E2A1F] hover:text-[#FAF7F1] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
