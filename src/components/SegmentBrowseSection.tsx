import { ArrowRight } from 'lucide-react';
import { FOUR_WHEELER_BRANDS, type EVSegment, type Vehicle } from '@/data/vehicles';
import { SafeImage } from './SafeImage';

interface SegmentBrowseSectionProps {
  vehicles: Vehicle[];
  onSelectSegment: (segment: EVSegment, brand?: string) => void;
}

const SEGMENTS: {
  id: EVSegment;
  title: string;
  subtitle: string;
  priceHint: string;
  image: string;
  imageAlt: string;
}[] = [
  {
    id: '2W',
    title: '2-Wheelers (2W)',
    subtitle: 'Electric scooters & commuter bikes tuned for daily Indian traffic.',
    priceHint: 'From ₹94,999 ex-showroom',
    image: '/src/assets/images/ev_2w_scooter_1798646695528.jpg',
    imageAlt: 'Electric scooter photographed in a clean studio setting',
  },
  {
    id: '3W',
    title: '3-Wheelers (3W)',
    subtitle: 'Passenger e-autos and commercial cargo loaders built for fleet uptime.',
    priceHint: 'From ₹3.19 Lakh ex-showroom',
    image: '/src/assets/images/ev_3w_passenger_1798646696619.jpg',
    imageAlt: 'Electric passenger three-wheeler auto-rickshaw in white and emerald green',
  },
  {
    id: '4W',
    title: '4-Wheelers (4W)',
    subtitle: 'Browse by brand across 10+ electric car & SUV manufacturers in India.',
    priceHint: 'From ₹9.99 Lakh ex-showroom',
    image: '/src/assets/images/mg_windsor_ev_front_1798647830736.jpg',
    imageAlt: 'Modern pearl white MG Windsor EV electric crossover in studio',
  },
];

export function SegmentBrowseSection({ vehicles, onSelectSegment }: SegmentBrowseSectionProps) {
  return (
    <section className="bg-[#F0F9FF] border-y border-[#BAE6FD] py-14 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-xs font-semibold text-[#0284C7] tracking-wide">
            Catalog Segments
          </p>
          <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight">
            Browse by Segment
          </h2>
          <p className="mt-1.5 text-sm text-[#475569]">
            Jump straight into side-by-side specifications or explore 4-Wheelers brand by brand.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SEGMENTS.map((seg) => {
            const count = vehicles.filter((v) => v.segment === seg.id).length;
            return (
              <button
                key={seg.id}
                type="button"
                onClick={() => onSelectSegment(seg.id)}
                className="group flex flex-col text-left bg-white border border-[#BAE6FD] rounded-xl overflow-hidden hover:border-[#0284C7] hover:shadow-[0_12px_32px_rgba(2,132,199,0.12)] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5E9]"
              >
                <div className="w-full aspect-[4/3] bg-[#F0F9FF] overflow-hidden">
                  <SafeImage
                    src={seg.image}
                    alt={seg.imageAlt}
                    fallbackTitle={seg.title}
                    className="w-full h-full group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-lg font-bold text-[#0F172A] group-hover:text-[#0284C7] transition-colors">
                      {seg.title}
                    </h3>
                    <span className="text-xs font-mono text-[#0369A1] tabular-nums shrink-0">
                      {count} models
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                    {seg.subtitle}
                  </p>
                  <div className="mt-auto pt-4 flex items-center justify-between text-xs border-t border-[#E0F2FE]">
                    <span className="font-mono font-medium text-[#0F172A] tabular-nums">
                      {seg.priceHint}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#0284C7]">
                      Explore
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* 4W Brand-First Quick Directory Strip */}
        <div className="mt-10 pt-8 border-t border-[#BAE6FD]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <h3 className="text-base font-bold text-[#0F172A]">
              4-Wheeler Brands in India
            </h3>
            <button
              type="button"
              onClick={() => onSelectSegment('4W', 'ALL')}
              className="text-xs font-semibold text-[#0284C7] hover:text-[#0369A1] inline-flex items-center gap-1 cursor-pointer"
            >
              <span>View All 4W Brands</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {FOUR_WHEELER_BRANDS.map((brand) => {
              const count = vehicles.filter(
                (v) => v.segment === '4W' && v.brand === brand.name
              ).length;
              return (
                <button
                  key={brand.name}
                  type="button"
                  onClick={() => onSelectSegment('4W', brand.name)}
                  className="bg-white border border-[#BAE6FD] hover:border-[#0284C7] hover:bg-[#E0F2FE]/40 rounded-xl px-4 py-3 text-left transition-all cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5E9]"
                >
                  <p className="text-sm font-bold text-[#0F172A] group-hover:text-[#0284C7] truncate">
                    {brand.name}
                  </p>
                  <p className="mt-0.5 text-[11px] font-mono text-[#475569] tabular-nums">
                    {count} {count === 1 ? 'model' : 'models'}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
