import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import type { EVSegment, Vehicle } from '@/data/vehicles';
import { DEFAULT_FILTERS, formatINRPrice } from '../utils/format';
import { SafeImage } from './SafeImage';

interface SearchModalProps {
  isOpen: boolean;
  vehicles: Vehicle[];
  onClose: () => void;
  onSelectVehicle: (vehicle: Vehicle) => void;
  onApplySearch: (query: string, segment: 'ALL' | EVSegment) => void;
}

export function SearchModal({
  isOpen,
  vehicles,
  onClose,
  onSelectVehicle,
  onApplySearch,
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [segment, setSegment] = useState<'ALL' | EVSegment>('ALL');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    setTimeout(() => inputRef.current?.focus(), 40);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const q = query.trim().toLowerCase();
  const matches = vehicles
    .filter((v) => {
      if (segment !== 'ALL' && v.segment !== segment) return false;
      if (!q) return true;
      return `${v.brand} ${v.model} ${v.name} ${v.bodyStyle} ${v.segment}`.toLowerCase().includes(q);
    })
    .slice(0, 8);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onApplySearch(query, segment);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-slate-950/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Search Electric Vehicles"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-2xl border-2 border-[#0EA5E9] shadow-2xl w-full max-w-2xl overflow-hidden">
        <form onSubmit={handleSubmit} className="p-4 border-b border-[#E0F2FE] bg-[#F0F9FF]/50">
          <div className="flex items-center gap-3">
            <Search className="w-5 h-5 text-[#0284C7] shrink-0" aria-hidden="true" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Indian EVs by brand or model (e.g. Nexon, BE 6, Hyundai, BYD)..."
              className="flex-1 text-base text-[#0F172A] placeholder:text-[#64748B] focus:outline-none bg-transparent"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              className="w-8 h-8 rounded-full inline-flex items-center justify-center text-[#475569] hover:bg-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1 bg-white border border-[#BAE6FD] p-1 rounded-lg">
              {(['ALL', '2W', '3W', '4W'] as const).map((seg) => (
                <button
                  key={seg}
                  type="button"
                  onClick={() => setSegment(seg)}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                    segment === seg
                      ? 'bg-[#0284C7] text-white'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  {seg === 'ALL' ? 'All' : seg}
                </button>
              ))}
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0284C7] hover:text-[#0369A1] cursor-pointer"
            >
              <span>Open Full Filter View</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </form>

        <div className="max-h-[60vh] overflow-y-auto divide-y divide-[#F0F9FF]">
          {matches.length === 0 ? (
            <div className="p-8 text-center">
              <p className="text-sm font-medium text-[#0F172A]">No instant matches found.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSegment('ALL');
                  onApplySearch(DEFAULT_FILTERS.query, DEFAULT_FILTERS.segment);
                  onClose();
                }}
                className="mt-2 text-xs font-semibold text-[#0284C7] hover:underline cursor-pointer"
              >
                Browse all {vehicles.length} vehicles
              </button>
            </div>
          ) : (
            matches.map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => {
                  onSelectVehicle(v);
                  onClose();
                }}
                className="w-full flex items-center gap-4 px-5 py-3.5 hover:bg-[#F0F9FF] transition-colors text-left cursor-pointer"
              >
                <div className="w-16 aspect-[4/3] rounded-md overflow-hidden bg-[#F0F9FF] shrink-0 border border-[#E0F2FE]">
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
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 text-xs text-[#475569]">
                    <span className="font-semibold text-[#0284C7]">{v.brand}</span>
                    <span aria-hidden="true">&middot;</span>
                    <span>{v.segment}</span>
                  </div>
                  <p className="text-sm font-bold text-[#0F172A] truncate">{v.model}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-xs font-mono font-semibold text-[#0F172A] tabular-nums">
                    {formatINRPrice(v.priceExShowroomINR)}
                  </p>
                  <p className="text-[11px] font-mono text-[#0284C7] tabular-nums">
                    {v.claimedRangeKm} km
                  </p>
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
