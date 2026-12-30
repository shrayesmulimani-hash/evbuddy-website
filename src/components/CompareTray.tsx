import { useState } from 'react';
import { GitCompareArrows, Trash2, X } from 'lucide-react';
import type { Vehicle } from '@/data/vehicles';
import { formatINRPrice, getSegmentFullName } from '../utils/format';
import { SafeImage } from './SafeImage';

interface CompareTrayProps {
  comparedVehicles: Vehicle[];
  onRemove: (vehicleId: string) => void;
  onClearAll: () => void;
  onViewDetails: (vehicle: Vehicle) => void;
}

export function CompareTray({
  comparedVehicles,
  onRemove,
  onClearAll,
  onViewDetails,
}: CompareTrayProps) {
  const [modalOpen, setModalOpen] = useState(false);

  if (comparedVehicles.length === 0) return null;

  return (
    <>
      {/* Compact Sticky Bottom Tray */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-2xl">
        <div className="bg-[#0F172A] text-white rounded-xl px-4 py-3 shadow-2xl border border-[#0284C7]/60 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <GitCompareArrows className="w-4 h-4 text-[#38BDF8] shrink-0" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-xs font-semibold truncate">
                {comparedVehicles.length} of 3 saved to compare
              </p>
              <p className="text-[11px] text-[#BAE6FD] truncate">
                {comparedVehicles.map((v) => `${v.brand} ${v.model}`).join(' · ')}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onClearAll}
              className="text-xs text-slate-300 hover:text-white px-2 py-1.5 cursor-pointer"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="px-3.5 py-2 text-xs font-semibold bg-[#0284C7] hover:bg-[#0EA5E9] text-white rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              Compare Now
            </button>
          </div>
        </div>
      </div>

      {/* Side-by-Side Comparison Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 backdrop-blur-[2px] p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="compare-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalOpen(false);
          }}
        >
          <div className="bg-white rounded-2xl border border-[#BAE6FD] shadow-2xl w-full max-w-5xl max-h-[90vh] flex flex-col overflow-hidden">
            <div className="px-6 py-4 border-b border-[#BAE6FD] bg-[#F0F9FF] flex items-center justify-between gap-4">
              <div>
                <h3 id="compare-modal-title" className="text-lg font-bold text-[#0F172A]">
                  Compare Electric Vehicles
                </h3>
                <p className="text-xs text-[#475569]">
                  Side-by-side specification comparison (max 3 models).
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close comparison"
                className="w-9 h-9 rounded-full inline-flex items-center justify-center text-[#475569] hover:bg-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-auto flex-1">
              <table className="w-full min-w-[640px] text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#BAE6FD] bg-[#F0F9FF]/50">
                    <th className="w-44 p-4 text-xs font-semibold text-[#475569] align-bottom">
                      Specification
                    </th>
                    {comparedVehicles.map((v) => (
                      <th key={v.id} className="p-4 align-top">
                        <div className="relative aspect-[4/3] w-full max-w-[200px] rounded-lg overflow-hidden bg-[#F0F9FF] border border-[#BAE6FD]">
                          <SafeImage
                            src={v.images[0].url}
                            fallbackSrc={v.images[0].fallbackUrl}
                            alt={v.images[0].alt}
                            focalPosition={v.images[0].focalPosition}
                            zoom={v.images[0].zoom}
                            flipX={v.images[0].flipX}
                            brand={v.brand}
                            model={v.model}
                            segment={v.segment}
                            className="w-full h-full"
                          />
                          <button
                            type="button"
                            onClick={() => onRemove(v.id)}
                            aria-label={`Remove ${v.brand} ${v.model}`}
                            className="absolute top-1.5 right-1.5 w-7 h-7 rounded-full bg-white/95 text-[#475569] hover:text-red-600 inline-flex items-center justify-center shadow cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setModalOpen(false);
                            onViewDetails(v);
                          }}
                          className="mt-2.5 block text-sm font-bold text-[#0F172A] hover:text-[#0284C7] text-left cursor-pointer"
                        >
                          {v.brand} {v.model}
                        </button>
                        <span className="text-xs font-normal text-[#475569]">
                          {getSegmentFullName(v.segment)}
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E0F2FE] text-sm">
                  {[
                    {
                      label: 'Ex-showroom Price',
                      render: (v: Vehicle) => formatINRPrice(v.priceExShowroomINR),
                    },
                    {
                      label: 'Claimed Range',
                      render: (v: Vehicle) => `${v.claimedRangeKm} km (${v.specs.performance.rangeStandard})`,
                    },
                    { label: 'Battery Capacity', render: (v: Vehicle) => `${v.batteryKwh} kWh` },
                    { label: 'Chemistry', render: (v: Vehicle) => v.specs.battery.chemistry },
                    { label: 'Top Speed', render: (v: Vehicle) => `${v.specs.performance.topSpeedKmh} km/h` },
                    { label: 'Motor Power', render: (v: Vehicle) => v.specs.performance.motorPower },
                    { label: 'Peak Torque', render: (v: Vehicle) => v.specs.performance.peakTorqueNm },
                    { label: 'Fast Charging', render: (v: Vehicle) => v.specs.battery.fastChargingTime },
                    { label: 'Battery Warranty', render: (v: Vehicle) => v.specs.battery.batteryWarranty },
                    { label: 'Ground Clearance', render: (v: Vehicle) => `${v.specs.dimensions.groundClearanceMm} mm` },
                    { label: 'Kerb Weight', render: (v: Vehicle) => `${v.specs.dimensions.kerbWeightKg} kg` },
                    { label: 'Boot / Payload', render: (v: Vehicle) => v.specs.dimensions.utilityCapacityValue },
                    { label: 'Seating', render: (v: Vehicle) => v.specs.dimensions.seatingCapacity },
                    { label: 'Safety', render: (v: Vehicle) => v.specs.features.safety },
                  ].map((row) => (
                    <tr key={row.label}>
                      <th scope="row" className="p-4 text-xs font-medium text-[#475569] bg-[#F0F9FF]/40">
                        {row.label}
                      </th>
                      {comparedVehicles.map((v) => (
                        <td
                          key={`${v.id}-${row.label}`}
                          className="p-4 text-xs font-mono font-medium text-[#0F172A] tabular-nums align-top"
                        >
                          {row.render(v)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
