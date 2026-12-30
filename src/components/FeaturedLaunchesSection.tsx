import { useRef } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Vehicle } from '@/data/vehicles';
import { VehicleCard } from './VehicleCard';

interface FeaturedLaunchesSectionProps {
  vehicles: Vehicle[];
  comparedIds: string[];
  onToggleCompare: (vehicleId: string) => void;
  onViewDetails: (vehicle: Vehicle) => void;
  onViewAll: () => void;
}

export function FeaturedLaunchesSection({
  vehicles,
  comparedIds,
  onToggleCompare,
  onViewDetails,
  onViewAll,
}: FeaturedLaunchesSectionProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const featured = vehicles.filter((v) => v.isFeatured || v.isNewLaunch);

  const scrollByCards = (direction: 'prev' | 'next') => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const distance = Math.max(320, el.clientWidth * 0.72);
    el.scrollBy({
      left: direction === 'next' ? distance : -distance,
      behavior: 'smooth',
    });
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-12 sm:pt-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-semibold text-[#0284C7] tracking-wide">
            Featured Showroom
          </p>
          <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight">
            Featured New Launches
          </h2>
          <p className="mt-1.5 text-sm text-[#475569]">
            Latest electric 2-wheelers, 3-wheelers, and cars now on sale across India.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden sm:flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollByCards('prev')}
              aria-label="Scroll featured launches left"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#BAE6FD] text-[#0F172A] hover:bg-[#F0F9FF] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCards('next')}
              aria-label="Scroll featured launches right"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#BAE6FD] text-[#0F172A] hover:bg-[#F0F9FF] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={onViewAll}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:text-[#0369A1] whitespace-nowrap cursor-pointer"
          >
            <span>View All EVs</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Horizontal Carousel Row */}
      <div
        ref={scrollContainerRef}
        className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4 sm:mx-0 sm:px-0 no-scrollbar"
      >
        {featured.map((vehicle) => (
          <div
            key={vehicle.id}
            className="snap-start shrink-0 w-[84vw] sm:w-[330px] lg:w-[348px]"
          >
            <VehicleCard
              vehicle={vehicle}
              onViewDetails={onViewDetails}
              isCompared={comparedIds.includes(vehicle.id)}
              onToggleCompare={onToggleCompare}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
