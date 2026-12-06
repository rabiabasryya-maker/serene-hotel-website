import { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { createConciergeInquiry } from '../lib/firebase';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection() {
  const { user, signIn, isSigningIn } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('Private Stay & Airport Transfer');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (user) {
      setName((prev) => prev || user.displayName || '');
      setEmail((prev) => prev || user.email || '');
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmittedRef(null);

    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (subject.trim().length < 2) {
      setError('Please enter an inquiry subject.');
      return;
    }
    if (message.trim().length < 10) {
      setError('Please enter a message of at least 10 characters.');
      return;
    }

    let activeUser = user;
    if (!activeUser) {
      activeUser = await signIn();
      if (!activeUser) {
        setError(
          'Please sign in with Google to save your concierge inquiry to your account.'
        );
        return;
      }
    }

    setSubmitting(true);
    try {
      const id = await createConciergeInquiry(activeUser.uid, {
        name,
        email,
        phone,
        subject,
        message,
      });
      setSubmittedRef(id);
      setMessage('');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to send inquiry right now. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="bg-[#F4EFE4] py-20 lg:py-24 border-b border-[#E5DEC9]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Contact Details */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5 text-xs tracking-[0.22em] uppercase text-[#9E7B3B] font-semibold mb-3">
              <span className="w-6 h-[1px] bg-[#B89047]" aria-hidden="true" />
              <span>Concierge &amp; Location</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0E2A1F] leading-[1.12] mb-4 text-balance">
              Plan Your Arrival in Islamabad
            </h2>

            <p className="text-sm sm:text-base text-[#516058] leading-relaxed mb-8">
              Whether arranging diplomatic delegations, family celebrations, or
              private Margalla trail excursions, our concierge team responds
              with bespoke care.
            </p>

            <div className="space-y-5 border-t border-[#E2D9C5] pt-6">
              <div className="flex items-start gap-3.5">
                <MapPin
                  className="w-5 h-5 text-[#B89047] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-[#16231D]">
                    Serene Hotel Islamabad
                  </p>
                  <p className="text-sm text-[#516058]">
                    Margalla Foothills Road, Sector F-6, Islamabad 44000,
                    Pakistan
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone
                  className="w-5 h-5 text-[#B89047] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-[#16231D]">
                    Reservations &amp; Concierge (Placeholder)
                  </p>
                  <p className="text-sm text-[#516058] tabular-nums">
                    +92 (51) 000-1234 · 24-Hour Front Desk
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail
                  className="w-5 h-5 text-[#B89047] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-[#16231D]">
                    Direct Email (Placeholder)
                  </p>
                  <p className="text-sm text-[#516058]">
                    concierge@serenehotel-demo.pk
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock
                  className="w-5 h-5 text-[#B89047] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-[#16231D]">
                    Check-In &amp; Check-Out
                  </p>
                  <p className="text-sm text-[#516058] tabular-nums">
                    Check-in 14:00 PKT · Check-out 12:00 PKT
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Validated Concierge Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-white border border-[#E5DEC9] rounded-2xl p-6 sm:p-8 shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-6 pb-4 border-b border-[#EFE9DB]">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#0E2A1F]">
                    Send a Concierge Inquiry
                  </h3>
                  <p className="text-xs text-[#5B6860]">
                    Saved securely to your Guest Portal in Firestore
                  </p>
                </div>
                {!user && (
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[#516058] mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    maxLength={100}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCD3BE] bg-[#FAF7F1]/55 text-sm text-[#16231D] focus:outline-none focus:border-[#0E2A1F]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[#516058] mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    maxLength={150}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCD3BE] bg-[#FAF7F1]/55 text-sm text-[#16231D] focus:outline-none focus:border-[#0E2A1F]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-medium text-[#516058] mb-1.5"
                  >
                    Phone Number (Optional)
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    maxLength={30}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+92 300 0000000"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCD3BE] bg-[#FAF7F1]/55 text-sm text-[#16231D] focus:outline-none focus:border-[#0E2A1F]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium text-[#516058] mb-1.5"
                  >
                    Inquiry Topic
                  </label>
                  <select
                    id="contact-subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCD3BE] bg-[#FAF7F1]/55 text-sm text-[#16231D] focus:outline-none focus:border-[#0E2A1F]"
                  >
                    <option value="Private Stay & Airport Transfer">
                      Private Stay &amp; Airport Transfer
                    </option>
                    <option value="Zafraan Dining Reservation">
                      Zafraan Dining Reservation
                    </option>
                    <option value="Executive Meetings & Events">
                      Executive Meetings &amp; Events
                    </option>
                    <option value="Spa & Wellness Retreat">
                      Spa &amp; Wellness Retreat
                    </option>
                  </select>
                </div>
              </div>

              <div className="mb-5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[#516058] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  maxLength={1000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share preferred dates, dining requests, or arrival details..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCD3BE] bg-[#FAF7F1]/55 text-sm text-[#16231D] focus:outline-none focus:border-[#0E2A1F]"
                />
              </div>

              {error && (
                <div
                  role="alert"
                  className="mb-4 flex items-center gap-2 text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{error}</span>
                </div>
              )}

              {submittedRef && (
                <div
                  role="status"
                  className="mb-4 flex items-center gap-2 text-xs font-medium text-[#0E2A1F] bg-[#EAF4EE] border border-[#B8D7C4] rounded-lg px-3.5 py-2.5"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#0E2A1F] shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    Concierge inquiry logged in Firestore (Demo Ref:{' '}
                    <span className="font-mono">{submittedRef.slice(0, 8)}</span>).
                  </span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting || isSigningIn}
                className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#0E2A1F] text-[#FAF7F1] text-sm font-semibold hover:bg-[#173D2E] transition-colors cursor-pointer disabled:opacity-60"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>
                  {submitting
                    ? 'Sending Inquiry...'
                    : user
                      ? 'Send Concierge Inquiry'
                      : 'Sign In & Send Inquiry'}
                </span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
