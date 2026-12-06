import {
  BedDouble,
  Car,
  Dumbbell,
  Flower2,
  UtensilsCrossed,
} from 'lucide-react';

const FEATURES = [
  {
    icon: BedDouble,
    title: 'Luxury Rooms',
    subtitle: '& Suites',
  },
  {
    icon: UtensilsCrossed,
    title: 'Fine Dining',
    subtitle: 'Restaurant',
  },
  {
    icon: Flower2,
    title: 'Relaxing Spa',
    subtitle: '& Wellness',
  },
  {
    icon: Dumbbell,
    title: 'Modern Fitness',
    subtitle: 'Center',
  },
  {
    icon: Car,
    title: 'Complimentary',
    subtitle: 'Valet Parking',
  },
];

export function FeatureStrip() {
  return (
    <section
      aria-label="Hotel Highlights"
      className="relative bg-[#FAF7F1] pt-14 pb-16 border-b border-[#EAE2D3] overflow-hidden"
    >
      {/* Subtle Botanical Accent Left */}
      <svg
        viewBox="0 0 120 140"
        fill="none"
        className="hidden xl:block absolute left-0 bottom-0 w-28 h-32 text-[#B89047]/30 pointer-events-none"
        aria-hidden="true"
      >
        <path
          d="M-10 130C25 110 42 75 45 20M45 70C20 68 8 52 5 38M45 90C68 82 82 65 88 45M26 105C45 104 62 112 72 126"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>

      {/* Subtle Botanical Accent Right */}
      <svg
        viewBox="0 0 120 140"
        fill="none"
        className="hidden xl:block absolute right-0 bottom-0 w-28 h-32 text-[#B89047]/30 pointer-events-none scale-x-[-1]"
        aria-hidden="true"
      >
        <path
          d="M-10 130C25 110 42 75 45 20M45 70C20 68 8 52 5 38M45 90C68 82 82 65 88 45M26 105C45 104 62 112 72 126"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>

      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-[#E4DCCB]">
          {FEATURES.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="flex flex-col items-center text-center px-4 py-5 group"
              >
                <Icon
                  className="w-7 h-7 text-[#B89047] mb-3 group-hover:scale-105 transition-transform duration-200"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <p className="text-sm font-medium text-[#1F2E27] leading-snug">
                  {feat.title}
                </p>
                <p className="text-sm font-medium text-[#1F2E27] leading-snug">
                  {feat.subtitle}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
