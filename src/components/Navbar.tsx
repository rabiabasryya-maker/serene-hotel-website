import { useEffect, useState } from 'react';
import { ArrowRight, Menu, User as UserIcon, X } from 'lucide-react';
import { LotusLogo } from './LotusLogo';
import { useAuth } from '../contexts/AuthContext';

interface NavbarProps {
  onOpenBooking: () => void;
  onOpenMyStays: () => void;
  savedBookingsCount: number;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Rooms', href: '#rooms' },
  { label: 'Dining', href: '#dining' },
  { label: 'Amenities', href: '#amenities' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({
  onOpenBooking,
  onOpenMyStays,
  savedBookingsCount,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0E2A1F]/95 backdrop-blur-md border-b border-[#D4AF6A]/20 py-3 shadow-[0_8px_30px_rgba(8,22,16,0.28)]'
          : 'bg-gradient-to-b from-[#091A13]/85 via-[#091A13]/45 to-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-6">
        {/* Zone 1: Brand Mark */}
        <a
          href="#home"
          className="flex items-center gap-2.5 text-[#FAF7F1] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A] rounded-md"
        >
          <LotusLogo className="w-8 h-8 shrink-0" />
          <span className="font-display text-2xl font-semibold tracking-tight text-[#FAF7F1]">
            Serene Hotel
          </span>
        </a>

        {/* Zone 2: Single-line Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#FAF7F1]/85"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#D4AF6A] transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-[#D4AF6A] hover:after:w-full after:transition-all after:duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A] rounded-sm"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenMyStays}
            className="inline-flex items-center gap-1.5 py-1 whitespace-nowrap shrink-0 text-[#D4AF6A] hover:text-[#E8C988] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A] rounded-sm"
          >
            <UserIcon className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {user
                ? `My Stays${savedBookingsCount > 0 ? ` (${savedBookingsCount})` : ''}`
                : 'Guest Portal'}
            </span>
          </button>
        </nav>

        {/* Zone 3: Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBooking}
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D4AF6A] text-[#0E2A1F] text-sm font-semibold hover:bg-[#E1BF7D] transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span>Book Now</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#FAF7F1]/25 text-[#FAF7F1] hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0E2A1F] border-t border-[#D4AF6A]/20 px-6 py-5 shadow-xl">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="py-2 text-base font-medium text-[#FAF7F1]/90 hover:text-[#D4AF6A] border-b border-white/10 transition-colors"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenMyStays();
              }}
              className="py-2.5 text-left text-base font-medium text-[#D4AF6A] hover:text-[#E8C988] border-b border-white/10 flex items-center gap-2 cursor-pointer"
            >
              <UserIcon className="w-4 h-4" aria-hidden="true" />
              <span>
                {user
                  ? `My Stays (${savedBookingsCount})`
                  : 'Guest Portal · Sign In'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking();
              }}
              className="mt-2 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#D4AF6A] text-[#0E2A1F] text-sm font-semibold hover:bg-[#E1BF7D] transition-colors cursor-pointer"
            >
              <span>Book Now</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
