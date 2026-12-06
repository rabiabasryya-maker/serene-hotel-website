import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { HOTEL_IMAGES } from '../data/hotelData';

const HIGHLIGHTS = [
  {
    title: 'Prime Location near Faisal Mosque',
    detail:
      'Minutes from Sector F-6, the diplomatic enclave, and Margalla hiking trails.',
  },
  {
    title: 'World-Class Hospitality',
    detail:
      'Attentive, discreet multilingual concierge inspired by traditional Pakistani warmth.',
  },
  {
    title: 'Modern Amenities',
    detail:
      'Heated rooftop infinity pool, Himalayan salt spa, and enterprise fiber connectivity.',
  },
  {
    title: 'Exceptional Service',
    detail:
      'Chauffeured Islamabad airport transfers, private dining setups, and 24-hour butler care.',
  },
];

interface WhyChooseSectionProps {
  onLearnMore: () => void;
}

export function WhyChooseSection({ onLearnMore }: WhyChooseSectionProps) {
  return (
    <section
      id="about"
      className="relative bg-[#FAF7F1] overflow-hidden border-b border-[#EAE2D3]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Landscape Photography: Faisal Mosque & Margalla Hills */}
          <div className="lg:col-span-6 relative min-h-[340px] lg:min-h-[520px] overflow-hidden">
            <img
              src={HOTEL_IMAGES.hero}
              alt="Faisal Mosque and the Margalla Hills skyline in Islamabad, Pakistan"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-[28%_48%] transition-transform duration-700 hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="hidden lg:block absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#FAF7F1] to-transparent"
            />
          </div>

          {/* Right Editorial Content */}
          <div className="lg:col-span-6 relative px-5 sm:px-10 lg:px-14 py-16 lg:py-20 flex flex-col justify-center">
            {/* Subtle Botanical Line Accent */}
            <svg
              viewBox="0 0 120 140"
              fill="none"
              className="hidden sm:block absolute right-2 top-8 w-28 h-32 text-[#B89047]/25 pointer-events-none"
              aria-hidden="true"
            >
              <path
                d="M110 10C80 35 65 75 60 125M60 70C85 65 100 50 106 32M60 95C36 88 22 72 18 52"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>

            <div className="flex items-center gap-2.5 text-xs tracking-[0.22em] uppercase text-[#9E7B3B] font-semibold mb-3">
              <span className="w-6 h-[1px] bg-[#B89047]" aria-hidden="true" />
              <span>Why Choose Us</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#0E2A1F] leading-[1.12] mb-6 text-balance">
              Your Perfect Stay in Islamabad
            </h2>

            <ul className="space-y-4 mb-8">
              {HIGHLIGHTS.map((item) => (
                <li key={item.title} className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-5 h-5 text-[#B89047] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-base font-semibold text-[#16231D]">
                      {item.title}
                    </p>
                    <p className="text-sm text-[#516058] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div>
              <button
                type="button"
                onClick={onLearnMore}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#B89047] text-[#0E2A1F] text-sm font-semibold hover:bg-[#0E2A1F] hover:text-[#FAF7F1] hover:border-[#0E2A1F] transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B89047]"
              >
                <span>Learn More</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
