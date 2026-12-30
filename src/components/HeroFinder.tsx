import { useState, type FormEvent } from 'react';
import { Car, Gauge, IndianRupee, Search } from 'lucide-react';
import type { EVSegment } from '@/data/vehicles';
import {
  BUDGET_OPTIONS,
  RANGE_OPTIONS,
  type BudgetBandId,
  type RangeBandId,
} from '../utils/format';
import { SafeImage } from './SafeImage';

interface HeroFinderProps {
  onSearchSubmit: (params: {
    query: string;
    segment: 'ALL' | EVSegment;
    budgetBand: BudgetBandId;
    rangeBand: RangeBandId;
  }) => void;
}

const SEGMENT_TABS: { id: 'ALL' | EVSegment; label: string }[] = [
  { id: 'ALL', label: 'All EVs' },
  { id: '2W', label: '2W · Scooters' },
  { id: '3W', label: '3W · Auto & Cargo' },
  { id: '4W', label: '4W · Cars & SUVs' },
];

export function HeroFinder({ onSearchSubmit }: HeroFinderProps) {
  const [query, setQuery] = useState('');
  const [segment, setSegment] = useState<'ALL' | EVSegment>('ALL');
  const [budgetBand, setBudgetBand] = useState<BudgetBandId>('all');
  const [rangeBand, setRangeBand] = useState<RangeBandId>('all');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSearchSubmit({ query, segment, budgetBand, rangeBand });
  };

  return (
    <section className="relative bg-[#0B2239] overflow-hidden">
      {/* Background Hero Photography with Sky-Slate Scrim */}
      <div className="absolute inset-0">
        <SafeImage
          src="/src/assets/images/hero_ev_suv_1798646695309.jpg"
          alt="Modern electric SUV parked outside a contemporary Indian pavilion at morning light"
          loading="eager"
          focalPosition="58% 48%"
          className="w-full h-full opacity-90"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#0C4A6E]/80 via-[#0F172A]/65 to-[#0F172A]/90"
          aria-hidden="true"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-16 sm:pt-20 sm:pb-20 lg:pt-24 lg:pb-24">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-[#7DD3FC] tracking-wide">
            India&apos;s Electric Vehicle Portal
          </p>
          <h1
            className="mt-3 text-white font-bold tracking-tight leading-[1.08]"
            style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.75rem)', textWrap: 'balance' }}
          >
            Find the Right Electric Vehicle in India.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#E0F2FE] max-w-2xl leading-relaxed">
            Compare verified specs, ex-showroom prices, claimed ARAI/MIDC range, brand-wise 4W lineups, and live EV charging points.
          </p>
        </div>

        {/* Elevated White Quick EV Finder Card with 2px Sky Blue Border */}
        <form
          onSubmit={handleSubmit}
          aria-label="Quick EV Finder"
          className="mt-10 bg-white rounded-2xl p-5 sm:p-6 lg:p-7 border-2 border-[#0EA5E9] shadow-[0_24px_64px_rgba(2,132,199,0.28)]"
        >
          {/* EV Type Selector Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E0F2FE]">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F172A]">
                <Car className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />
                <span>EV Type (2W / 3W / 4W)</span>
              </span>

              <div
                role="group"
                aria-label="Select EV segment"
                className="flex flex-wrap items-center gap-1 bg-[#F0F9FF] border border-[#BAE6FD] p-1 rounded-xl"
              >
                {SEGMENT_TABS.map((tab) => {
                  const active = segment === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setSegment(tab.id)}
                      aria-pressed={active}
                      className={`px-3.5 py-2 text-xs sm:text-[13px] font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5E9] ${
                        active
                          ? 'bg-[#0284C7] text-white shadow-sm'
                          : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <span className="text-xs font-medium text-[#475569] hidden md:inline">
              Ex-showroom India &middot; Updated weekly
            </span>
          </div>

          {/* Search, Budget, Range, CTA Row */}
          <div className="mt-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            <div className="md:col-span-4">
              <label
                htmlFor="hero-ev-query"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F172A] mb-1.5"
              >
                <Search className="w-3.5 h-3.5 text-[#0284C7]" aria-hidden="true" />
                <span>Brand or Model</span>
              </label>
              <input
                id="hero-ev-query"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g. Nexon.ev, BE 6, Ather, Treo"
                className="w-full h-12 px-4 text-sm text-[#0F172A] bg-[#F0F9FF]/60 border border-[#BAE6FD] rounded-xl placeholder:text-[#64748B] focus:bg-white focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-[#0EA5E9]/25"
              />
            </div>

            <div className="md:col-span-3">
              <label
                htmlFor="hero-ev-budget"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F172A] mb-1.5"
              >
                <IndianRupee className="w-3.5 h-3.5 text-[#0284C7]" aria-hidden="true" />
                <span>Budget</span>
              </label>
              <select
                id="hero-ev-budget"
                value={budgetBand}
                onChange={(e) => setBudgetBand(e.target.value as BudgetBandId)}
                className="w-full h-12 px-3.5 text-sm text-[#0F172A] bg-[#F0F9FF]/60 border border-[#BAE6FD] rounded-xl focus:bg-white focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-[#0EA5E9]/25 cursor-pointer"
              >
                {BUDGET_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <label
                htmlFor="hero-ev-range"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F172A] mb-1.5"
              >
                <Gauge className="w-3.5 h-3.5 text-[#0284C7]" aria-hidden="true" />
                <span>Range (ARAI/MIDC)</span>
              </label>
              <select
                id="hero-ev-range"
                value={rangeBand}
                onChange={(e) => setRangeBand(e.target.value as RangeBandId)}
                className="w-full h-12 px-3.5 text-sm text-[#0F172A] bg-[#F0F9FF]/60 border border-[#BAE6FD] rounded-xl focus:bg-white focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-[#0EA5E9]/25 cursor-pointer"
              >
                {RANGE_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <button
                type="submit"
                className="w-full h-12 inline-flex items-center justify-center gap-2 px-5 text-sm font-bold text-white bg-gradient-to-r from-[#0284C7] to-[#0EA5E9] hover:from-[#0369A1] hover:to-[#0284C7] rounded-xl shadow-[0_8px_20px_rgba(2,132,199,0.3)] hover:shadow-[0_12px_24px_rgba(2,132,199,0.38)] hover:-translate-y-0.5 active:translate-y-0 transition-all whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5E9] focus-visible:ring-offset-2"
              >
                <Search className="w-4 h-4 shrink-0 stroke-[2.5]" aria-hidden="true" />
                <span>Find My EV</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
