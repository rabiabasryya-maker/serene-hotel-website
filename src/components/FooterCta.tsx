import {
  ArrowRight,
  Award,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { HOTEL_IMAGES } from '../data/hotelData';
import { LotusLogo } from './LotusLogo';

interface FooterCtaProps {
  onOpenBooking: () => void;
  onOpenMyStays: () => void;
}

export function FooterCta({ onOpenBooking, onOpenMyStays }: FooterCtaProps) {
  return (
    <footer className="bg-[#081A13] text-[#FAF7F1]">
      {/* Cinematic CTA Banner */}
      <div className="relative py-20 sm:py-24 overflow-hidden border-b border-[#D4AF6A]/20">
        <img
          src={HOTEL_IMAGES.premierSuite}
          alt="Warm luxury velvet parlor inside Serene Hotel Islamabad"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#081A13] via-[#0A2017]/80 to-[#0A2017]/75"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
            <div className="lg:col-span-7 lg:col-start-3 text-center">
              <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#FAF7F1] leading-tight mb-3 text-balance">
                Ready for an Unforgettable Stay?
              </h2>
              <p className="text-sm sm:text-base text-[#FAF7F1]/85 max-w-lg mx-auto mb-7">
                Book your stay today and experience the best of Pakistan.
              </p>
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-[#D4AF6A] text-[#0E2A1F] text-sm font-semibold hover:bg-[#E4C585] transition-colors cursor-pointer shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Book Now</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Quiet Hospitality Accolades */}
            <div className="lg:col-span-3 flex lg:flex-col justify-center gap-6 lg:gap-4 text-center lg:text-left border-t lg:border-t-0 lg:border-l border-white/15 pt-6 lg:pt-0 lg:pl-8">
              <div className="flex items-center gap-3">
                <Star
                  className="w-5 h-5 text-[#D4AF6A] shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold text-[#FAF7F1]">
                    5.0 Guest Standard
                  </p>
                  <p className="text-xs text-[#FAF7F1]/65">
                    Sample Hospitality Showcase
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Award
                  className="w-5 h-5 text-[#D4AF6A] shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold text-[#FAF7F1]">
                    Margalla Retreat
                  </p>
                  <p className="text-xs text-[#FAF7F1]/65">
                    Islamabad, Pakistan
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <ShieldCheck
                  className="w-5 h-5 text-[#D4AF6A] shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold text-[#FAF7F1]">
                    Demo Booking Portal
                  </p>
                  <p className="text-xs text-[#FAF7F1]/65">
                    No live payment required
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-3">
              <LotusLogo className="w-9 h-9" />
              <div>
                <p className="font-display text-2xl font-semibold text-[#FAF7F1]">
                  Serene Hotel
                </p>
                <p className="text-[11px] tracking-[0.2em] uppercase text-[#D4AF6A]">
                  Stay · Relax · Rejuvenate
                </p>
              </div>
            </div>
            <p className="text-sm text-[#FAF7F1]/70 max-w-sm leading-relaxed mt-3">
              A serene five-star sanctuary in Islamabad framed by the Margalla
              Hills, curated for warm Pakistani hospitality and tranquil stays.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#D4AF6A] mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF7F1]/80">
              <li>
                <a href="#home" className="hover:text-[#D4AF6A] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#rooms" className="hover:text-[#D4AF6A] transition-colors">
                  Rooms &amp; Suites
                </a>
              </li>
              <li>
                <a href="#amenities" className="hover:text-[#D4AF6A] transition-colors">
                  Dining &amp; Amenities
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#D4AF6A] transition-colors">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#D4AF6A] transition-colors">
                  About Islamabad
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenMyStays}
                  className="hover:text-[#D4AF6A] transition-colors cursor-pointer"
                >
                  Guest Portal
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#D4AF6A] mb-4">
              Contact &amp; Social
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF7F1]/80 mb-5">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D4AF6A] mt-0.5 shrink-0" aria-hidden="true" />
                <span>Margalla Foothills Road, Sector F-6, Islamabad</span>
              </li>
              <li className="flex items-center gap-2.5 tabular-nums">
                <Phone className="w-4 h-4 text-[#D4AF6A] shrink-0" aria-hidden="true" />
                <span>+92 (51) 000-1234 (Placeholder)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D4AF6A] shrink-0" aria-hidden="true" />
                <span>concierge@serenehotel-demo.pk</span>
              </li>
            </ul>

            <div className="flex items-center gap-3">
              <a
                href="#contact"
                aria-label="Serene Hotel Instagram"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-[#FAF7F1]/80 hover:border-[#D4AF6A] hover:text-[#D4AF6A] transition-colors"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                aria-label="Serene Hotel LinkedIn"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-[#FAF7F1]/80 hover:border-[#D4AF6A] hover:text-[#D4AF6A] transition-colors"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#FAF7F1]/55">
          <p>
            © {new Date().getFullYear()} Serene Hotel Islamabad. All rights
            reserved.
          </p>
          <p>
            Demo Hospitality Showcase · Sample PKR pricing &amp; demo booking
            requests
          </p>
        </div>
      </div>
    </footer>
  );
}
