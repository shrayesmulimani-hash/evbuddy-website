import { ArrowUpRight, Check, Plus } from 'lucide-react';
import type { Vehicle } from '@/data/vehicles';
import { formatINRPrice, getSegmentFullName } from '../utils/format';
import { SafeImage } from './SafeImage';

interface VehicleCardProps {
  vehicle: Vehicle;
  onViewDetails: (vehicle: Vehicle) => void;
  isCompared: boolean;
  onToggleCompare: (vehicleId: string) => void;
}

export function VehicleCard({
  vehicle,
  onViewDetails,
  isCompared,
  onToggleCompare,
}: VehicleCardProps) {
  const heroPhoto = vehicle.images[0];

  return (
    <article className="group flex flex-col h-full bg-white border border-[#BAE6FD] rounded-xl overflow-hidden hover:border-[#0284C7] hover:shadow-[0_12px_32px_rgba(2,132,199,0.1)] transition-all duration-200">
      {/* Primary Photo (Uniform 4:3 Ratio) */}
      <button
        type="button"
        onClick={() => onViewDetails(vehicle)}
        className="relative w-full aspect-[4/3] overflow-hidden bg-[#F0F9FF] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0EA5E9]"
        aria-label={`View details for ${vehicle.brand} ${vehicle.model}`}
      >
        <SafeImage
          src={heroPhoto.url}
          fallbackSrc={heroPhoto.fallbackUrl}
          alt={heroPhoto.alt}
          focalPosition={heroPhoto.focalPosition}
          zoom={heroPhoto.zoom}
          flipX={heroPhoto.flipX}
          brand={vehicle.brand}
          model={vehicle.model}
          angleLabel={heroPhoto.angle}
          segment={vehicle.segment}
          className="w-full h-full group-hover:scale-[1.03] transition-transform duration-300"
        />
        {vehicle.isNewLaunch && (
          <span className="absolute top-3 left-3 bg-[#0284C7] text-white text-[11px] font-semibold tracking-wide px-2.5 py-1 rounded-md shadow-sm">
            New Launch
          </span>
        )}
      </button>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-center gap-2 text-xs text-[#475569]">
          <span className="font-semibold text-[#0284C7]">{vehicle.brand}</span>
          <span aria-hidden="true">&middot;</span>
          <span>{getSegmentFullName(vehicle.segment)}</span>
        </div>

        <h3 className="mt-1.5 text-lg font-bold text-[#0F172A] tracking-tight leading-snug">
          <button
            type="button"
            onClick={() => onViewDetails(vehicle)}
            className="text-left hover:text-[#0284C7] transition-colors cursor-pointer"
          >
            {vehicle.brand} {vehicle.model}
          </button>
        </h3>

        <p className="mt-1 text-xs text-[#475569] line-clamp-1">
          {vehicle.variantHighlight}
        </p>

        {/* Key Specs Row — Tabular Numerals */}
        <dl className="mt-5 pt-4 border-t border-[#E0F2FE] grid grid-cols-3 gap-3 text-left">
          <div>
            <dt className="text-[11px] text-[#475569]">Ex-showroom</dt>
            <dd className="mt-0.5 text-sm font-semibold font-mono text-[#0F172A] tabular-nums whitespace-nowrap">
              {formatINRPrice(vehicle.priceExShowroomINR)}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] text-[#475569]">Range</dt>
            <dd className="mt-0.5 text-sm font-semibold font-mono text-[#0284C7] tabular-nums whitespace-nowrap">
              {vehicle.claimedRangeKm} km
            </dd>
          </div>
          <div>
            <dt className="text-[11px] text-[#475569]">Battery</dt>
            <dd className="mt-0.5 text-sm font-semibold font-mono text-[#0F172A] tabular-nums whitespace-nowrap">
              {vehicle.batteryKwh} kWh
            </dd>
          </div>
        </dl>

        {/* Actions */}
        <div className="mt-auto pt-5 flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onViewDetails(vehicle)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 text-sm font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5E9] focus-visible:ring-offset-1"
          >
            <span>View Details</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onToggleCompare(vehicle.id)}
            aria-label={isCompared ? `Remove ${vehicle.brand} ${vehicle.model} from compare` : `Save ${vehicle.brand} ${vehicle.model} to compare`}
            aria-pressed={isCompared}
            className={`inline-flex items-center justify-center gap-1 py-2.5 px-3 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5E9] ${
              isCompared
                ? 'border-[#0284C7] bg-[#E0F2FE] text-[#0369A1]'
                : 'border-[#BAE6FD] text-[#0F172A] hover:bg-[#F0F9FF]'
            }`}
          >
            {isCompared ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#0284C7] shrink-0" aria-hidden="true" />
                <span>Saved</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Compare</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
