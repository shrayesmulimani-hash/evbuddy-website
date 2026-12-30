import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Calculator,
  Check,
  ChevronLeft,
  ChevronRight,
  Plus,
  X,
} from 'lucide-react';
import type { Vehicle } from '@/data/vehicles';
import {
  calculateOnRoadEstimate,
  formatExactINR,
  formatINRPrice,
  getSegmentFullName,
} from '../utils/format';
import { SafeImage } from './SafeImage';
import { AdSlot } from './AdSlot';

interface ProductDetailViewProps {
  vehicle: Vehicle;
  isCompared: boolean;
  onToggleCompare: (vehicleId: string) => void;
  onBackToSearch: () => void;
  relatedVehicles: Vehicle[];
  onSelectVehicle: (vehicle: Vehicle) => void;
}

const INDIAN_STATES = [
  'Karnataka',
  'Maharashtra',
  'Delhi',
  'Tamil Nadu',
  'Gujarat',
  'Telangana',
  'Uttar Pradesh',
  'Kerala',
  'West Bengal',
  'Rajasthan',
];

export function ProductDetailView({
  vehicle,
  isCompared,
  onToggleCompare,
  onBackToSearch,
  relatedVehicles,
  onSelectVehicle,
}: ProductDetailViewProps) {
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [estimateOpen, setEstimateOpen] = useState(false);
  const [selectedState, setSelectedState] = useState('Karnataka');

  useEffect(() => {
    setActivePhotoIndex(0);
    setEstimateOpen(false);
  }, [vehicle.id]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (estimateOpen) {
        if (e.key === 'Escape') setEstimateOpen(false);
        return;
      }
      if (e.key === 'ArrowRight') {
        setActivePhotoIndex((i) => (i + 1) % vehicle.images.length);
      } else if (e.key === 'ArrowLeft') {
        setActivePhotoIndex((i) => (i - 1 + vehicle.images.length) % vehicle.images.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [vehicle.images.length, estimateOpen]);

  const activePhoto = vehicle.images[activePhotoIndex];
  const estimate = calculateOnRoadEstimate(vehicle, selectedState);

  const specSections = [
    {
      title: 'Performance & Range',
      rows: [
        {
          label: `Claimed Range (${vehicle.specs.performance.rangeStandard})`,
          value: `${vehicle.specs.performance.claimedRangeKm} km`,
        },
        { label: 'Top Speed', value: `${vehicle.specs.performance.topSpeedKmh} km/h` },
        { label: 'Motor Power', value: vehicle.specs.performance.motorPower },
        { label: 'Peak Torque', value: vehicle.specs.performance.peakTorqueNm },
        { label: 'Acceleration', value: vehicle.specs.performance.acceleration },
      ],
    },
    {
      title: 'Battery & Charging',
      rows: [
        { label: 'Battery Capacity', value: `${vehicle.specs.battery.capacityKwh} kWh` },
        { label: 'Battery Chemistry', value: vehicle.specs.battery.chemistry },
        { label: 'Standard Charging Time', value: vehicle.specs.battery.standardChargingTime },
        { label: 'Fast Charging Time (10–80%)', value: vehicle.specs.battery.fastChargingTime },
        { label: 'Battery Warranty', value: vehicle.specs.battery.batteryWarranty },
        { label: 'Vehicle Warranty', value: vehicle.specs.battery.vehicleWarranty },
      ],
    },
    {
      title: 'Dimensions & Utility',
      rows: [
        {
          label: vehicle.specs.dimensions.utilityCapacityLabel,
          value: vehicle.specs.dimensions.utilityCapacityValue,
        },
        { label: 'Ground Clearance', value: `${vehicle.specs.dimensions.groundClearanceMm} mm` },
        { label: 'Kerb Weight', value: `${vehicle.specs.dimensions.kerbWeightKg} kg` },
        { label: 'Seating Capacity', value: vehicle.specs.dimensions.seatingCapacity },
      ],
    },
    {
      title: 'Features & Safety',
      rows: [
        { label: 'Connectivity & App', value: vehicle.specs.features.connectivity },
        { label: 'Braking System', value: vehicle.specs.features.brakes },
        { label: 'Safety (Airbags / ABS / CBS)', value: vehicle.specs.features.safety },
        { label: 'Riding / Driving Modes', value: vehicle.specs.features.ridingModes },
      ],
    },
  ];

  const handlePrev = () => {
    setActivePhotoIndex((i) => (i - 1 + vehicle.images.length) % vehicle.images.length);
  };

  const handleNext = () => {
    setActivePhotoIndex((i) => (i + 1) % vehicle.images.length);
  };

  return (
    <div className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16">
        {/* Top Breadcrumb & Back */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#E0F2FE]">
          <button
            type="button"
            onClick={onBackToSearch}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#475569] hover:text-[#0284C7] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Search</span>
          </button>

          <div className="flex items-center gap-2 text-xs text-[#475569]">
            <span className="font-semibold text-[#0284C7]">{vehicle.brand}</span>
            <span aria-hidden="true">&middot;</span>
            <span>{getSegmentFullName(vehicle.segment)}</span>
            <span aria-hidden="true">&middot;</span>
            <span>{vehicle.bodyStyle}</span>
          </div>
        </div>

        {/* Main 2-Column Header + 5-Photo Interactive Gallery */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: 5-Photo Interactive Gallery */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#F0F9FF] border border-[#BAE6FD]">
              <SafeImage
                key={`${vehicle.id}-photo-${activePhotoIndex}`}
                src={activePhoto.url}
                fallbackSrc={activePhoto.fallbackUrl}
                alt={activePhoto.alt}
                focalPosition={activePhoto.focalPosition}
                zoom={activePhoto.zoom}
                flipX={activePhoto.flipX}
                loading="eager"
                brand={vehicle.brand}
                model={vehicle.model}
                angleLabel={activePhoto.angle}
                segment={vehicle.segment}
                className="w-full h-full"
              />

              {/* Prev / Next Gallery Arrows */}
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous vehicle photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 hover:bg-white text-[#0F172A] border border-[#BAE6FD] shadow-md inline-flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5E9]"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next vehicle photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 hover:bg-white text-[#0F172A] border border-[#BAE6FD] shadow-md inline-flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5E9]"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Photo Counter */}
              <div className="absolute bottom-3 right-3 bg-[#0F172A]/80 text-white text-xs font-mono tabular-nums px-2.5 py-1 rounded">
                {activePhotoIndex + 1} / {vehicle.images.length}
              </div>
            </div>

            {/* Active Caption */}
            <p className="mt-2.5 text-xs text-[#475569]">
              <span className="font-semibold text-[#0F172A]">{activePhoto.alt}:</span>{' '}
              {activePhoto.caption}
            </p>

            {/* Row of 5 Clickable Thumbnail Slots */}
            <div
              role="group"
              aria-label="Vehicle photo gallery thumbnails"
              className="mt-4 grid grid-cols-5 gap-2.5 sm:gap-3"
            >
              {vehicle.images.map((photo, idx) => {
                const isSelected = idx === activePhotoIndex;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActivePhotoIndex(idx)}
                    aria-label={`Show photo ${idx + 1}: ${photo.alt}`}
                    aria-current={isSelected ? 'true' : undefined}
                    className={`group text-left rounded-xl overflow-hidden border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5E9] ${
                      isSelected
                        ? 'border-[#0284C7] ring-2 ring-[#0EA5E9]/25'
                        : 'border-[#BAE6FD] opacity-85 hover:opacity-100 hover:border-[#0284C7]'
                    }`}
                  >
                    <div className="aspect-[4/3] w-full bg-[#F0F9FF]">
                      <SafeImage
                        src={photo.url}
                        fallbackSrc={photo.fallbackUrl}
                        alt={photo.alt}
                        focalPosition={photo.focalPosition}
                        zoom={photo.zoom}
                        flipX={photo.flipX}
                        brand={vehicle.brand}
                        model={vehicle.model}
                        angleLabel={photo.angle}
                        segment={vehicle.segment}
                        className="w-full h-full"
                      />
                    </div>
                    <span
                      className={`block px-1 py-1.5 text-[10px] sm:text-[11px] font-semibold truncate text-center ${
                        isSelected ? 'bg-[#E0F2FE] text-[#0369A1]' : 'bg-white text-[#475569]'
                      }`}
                    >
                      {photo.angle === 'Interior/Dashboard' ? 'Interior' : photo.angle}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Summary & Primary CTAs */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="flex items-center gap-2 text-xs text-[#475569]">
              <span className="font-semibold text-[#0284C7]">{vehicle.brand}</span>
              <span aria-hidden="true">&middot;</span>
              <span>{vehicle.segment}</span>
              {vehicle.isNewLaunch && (
                <>
                  <span aria-hidden="true">&middot;</span>
                  <span className="font-semibold text-[#0369A1]">New Launch</span>
                </>
              )}
            </div>

            <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight leading-tight">
              {vehicle.brand} {vehicle.model}
            </h1>

            <p className="mt-1.5 text-sm font-medium text-[#475569]">
              {vehicle.variantHighlight}
            </p>

            <div className="mt-6 pt-5 border-t border-[#BAE6FD]">
              <span className="text-xs text-[#475569]">Starting Ex-showroom Price (India)</span>
              <p className="mt-1 text-3xl font-bold font-mono text-[#0F172A] tabular-nums">
                {formatINRPrice(vehicle.priceExShowroomINR)}
              </p>
              <p className="mt-0.5 text-xs text-[#475569] font-mono tabular-nums">
                Variant Range: {vehicle.priceRangeLabel}
              </p>
            </div>

            <p className="mt-5 text-[15px] text-[#334155] leading-relaxed">
              {vehicle.shortSummary}
            </p>

            {/* Primary CTA Row */}
            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => onToggleCompare(vehicle.id)}
                aria-pressed={isCompared}
                className={`flex-1 inline-flex items-center justify-center gap-2 h-12 px-5 text-sm font-semibold rounded-xl border transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5E9] ${
                  isCompared
                    ? 'bg-[#E0F2FE] border-[#0284C7] text-[#0369A1] hover:bg-[#BAE6FD]/60'
                    : 'bg-[#0284C7] border-[#0284C7] text-white hover:bg-[#0369A1]'
                }`}
              >
                {isCompared ? (
                  <>
                    <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Saved to Compare</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Save to Compare</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setEstimateOpen(true)}
                className="flex-1 inline-flex items-center justify-center gap-2 h-12 px-5 text-sm font-semibold rounded-xl border border-[#BAE6FD] text-[#0F172A] bg-white hover:bg-[#F0F9FF] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5E9]"
              >
                <Calculator className="w-4 h-4 text-[#0284C7] shrink-0" aria-hidden="true" />
                <span>Check On-Road Estimate</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onBackToSearch}
              className="mt-3 w-full inline-flex items-center justify-center gap-1.5 h-10 text-sm font-medium text-[#475569] hover:text-[#0284C7] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Search Results</span>
            </button>
          </div>
        </div>

        {/* Quick Highlights Strip */}
        <section
          aria-label="Key specifications strip"
          className="mt-12 bg-[#F0F9FF] border border-[#BAE6FD] rounded-2xl grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-[#BAE6FD]"
        >
          <div className="p-5">
            <p className="text-xs text-[#475569]">Starting Price</p>
            <p className="mt-1 text-lg font-bold font-mono text-[#0F172A] tabular-nums">
              {formatINRPrice(vehicle.priceExShowroomINR)}
            </p>
          </div>
          <div className="p-5">
            <p className="text-xs text-[#475569]">
              Claimed Range ({vehicle.specs.performance.rangeStandard})
            </p>
            <p className="mt-1 text-lg font-bold font-mono text-[#0284C7] tabular-nums">
              {vehicle.claimedRangeKm} km
            </p>
          </div>
          <div className="p-5">
            <p className="text-xs text-[#475569]">Battery Capacity</p>
            <p className="mt-1 text-lg font-bold font-mono text-[#0F172A] tabular-nums">
              {vehicle.batteryKwh} kWh
            </p>
          </div>
          <div className="p-5">
            <p className="text-xs text-[#475569]">Charging Time</p>
            <p className="mt-1 text-sm sm:text-[15px] font-bold font-mono text-[#0F172A] tabular-nums leading-snug">
              {vehicle.specs.battery.fastChargingTime.startsWith('N/A')
                ? vehicle.specs.battery.standardChargingTime.split('(')[0].trim()
                : vehicle.specs.battery.fastChargingTime.split('(')[0].trim()}
            </p>
          </div>
          <div className="p-5 col-span-2 sm:col-span-1">
            <p className="text-xs text-[#475569]">Top Speed</p>
            <p className="mt-1 text-lg font-bold font-mono text-[#0F172A] tabular-nums">
              {vehicle.specs.performance.topSpeedKmh} km/h
            </p>
          </div>
        </section>

        {/* Structured Specifications Tables */}
        <section className="mt-14">
          <div className="mb-8">
            <p className="text-xs font-semibold text-[#0284C7] tracking-wide">
              Technical Sheet
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight">
              Full Specifications
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {specSections.map((group) => (
              <div
                key={group.title}
                className="border border-[#BAE6FD] rounded-xl overflow-hidden bg-white"
              >
                <div className="px-5 py-3.5 bg-[#F0F9FF] border-b border-[#BAE6FD]">
                  <h3 className="text-sm font-bold text-[#0F172A]">{group.title}</h3>
                </div>
                <table className="w-full text-left border-collapse">
                  <tbody className="divide-y divide-[#E0F2FE]">
                    {group.rows.map((row) => (
                      <tr key={row.label}>
                        <th
                          scope="row"
                          className="w-[46%] py-3.5 px-5 text-xs sm:text-[13px] font-medium text-[#475569] align-top"
                        >
                          {row.label}
                        </th>
                        <td className="py-3.5 px-5 text-xs sm:text-[13.5px] font-semibold text-[#0F172A] font-mono tabular-nums align-top">
                          {row.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* AdSense Banner Slot */}
      <AdSlot slotLabel="EVBuddy Vehicle Detail — Financing & Insurance Banner Slot" className="my-6" />

      {/* Related Vehicles */}
      {relatedVehicles.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] tracking-tight mb-6">
            More {getSegmentFullName(vehicle.segment)}s to Consider
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedVehicles.slice(0, 3).map((rel) => (
              <button
                key={rel.id}
                type="button"
                onClick={() => onSelectVehicle(rel)}
                className="group flex items-center gap-4 p-3 border border-[#BAE6FD] rounded-xl bg-white hover:border-[#0284C7] hover:bg-[#F0F9FF]/50 transition-colors text-left cursor-pointer"
              >
                <div className="w-28 aspect-[4/3] rounded-lg overflow-hidden shrink-0 bg-[#F0F9FF]">
                  <SafeImage
                    src={rel.images[0].url}
                    fallbackSrc={rel.images[0].fallbackUrl}
                    alt={rel.images[0].alt}
                    focalPosition={rel.images[0].focalPosition}
                    zoom={rel.images[0].zoom}
                    flipX={rel.images[0].flipX}
                    brand={rel.brand}
                    model={rel.model}
                    segment={rel.segment}
                    className="w-full h-full"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#0284C7]">{rel.brand}</p>
                  <p className="text-sm font-bold text-[#0F172A] group-hover:text-[#0284C7] truncate">
                    {rel.model}
                  </p>
                  <p className="mt-1 text-xs font-mono text-[#475569] tabular-nums">
                    {formatINRPrice(rel.priceExShowroomINR)} &middot; {rel.claimedRangeKm} km
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* On-Road Price Estimate Modal */}
      {estimateOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-[2px] p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="onroad-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setEstimateOpen(false);
          }}
        >
          <div className="bg-white rounded-2xl border border-[#BAE6FD] shadow-2xl max-w-md w-full p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 id="onroad-modal-title" className="text-lg font-bold text-[#0F172A]">
                  On-Road Price Estimate
                </h3>
                <p className="text-xs text-[#475569] mt-0.5">
                  {vehicle.brand} {vehicle.model}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEstimateOpen(false)}
                aria-label="Close on-road estimate"
                className="w-8 h-8 rounded-full inline-flex items-center justify-center text-[#475569] hover:bg-[#F0F9FF] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-5">
              <label htmlFor="state-selector" className="block text-xs font-medium text-[#475569] mb-1.5">
                Select State / UT
              </label>
              <select
                id="state-selector"
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                className="w-full h-11 px-3 text-sm bg-[#F0F9FF] border border-[#BAE6FD] rounded-lg focus:outline-none focus:border-[#0284C7]"
              >
                {INDIAN_STATES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            <dl className="mt-5 divide-y divide-[#E0F2FE] text-sm">
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#475569]">Ex-showroom Price</dt>
                <dd className="font-mono font-medium text-[#0F172A] tabular-nums">
                  {formatExactINR(estimate.exShowroom)}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#475569]">Registration &amp; EV RTO Est.</dt>
                <dd className="font-mono font-medium text-[#0F172A] tabular-nums">
                  {formatExactINR(estimate.registrationAndRto)}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#475569]">Comprehensive Insurance Est.</dt>
                <dd className="font-mono font-medium text-[#0F172A] tabular-nums">
                  {formatExactINR(estimate.insuranceEstimate)}
                </dd>
              </div>
              {estimate.tcsOrHandling > 0 && (
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#475569]">TCS (1% &ge; ₹10 Lakh)</dt>
                  <dd className="font-mono font-medium text-[#0F172A] tabular-nums">
                    {formatExactINR(estimate.tcsOrHandling)}
                  </dd>
                </div>
              )}
              <div className="py-3.5 flex justify-between gap-4 text-base font-bold text-[#0F172A]">
                <dt>Estimated On-Road Total</dt>
                <dd className="font-mono text-[#0284C7] tabular-nums">
                  {formatExactINR(estimate.totalEstimate)}
                </dd>
              </div>
            </dl>

            <p className="mt-3 text-xs text-[#475569] leading-relaxed bg-[#F0F9FF] p-3 rounded-lg border border-[#E0F2FE]">
              {estimate.note}
            </p>

            <button
              type="button"
              onClick={() => setEstimateOpen(false)}
              className="mt-5 w-full h-11 text-sm font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-lg transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
