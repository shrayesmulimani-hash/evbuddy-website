import { Building2, RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { FOUR_WHEELER_BRANDS, type EVSegment, type Vehicle } from '@/data/vehicles';
import {
  BUDGET_OPTIONS,
  RANGE_OPTIONS,
  filterAndSortVehicles,
  type BudgetBandId,
  type RangeBandId,
  type SearchFilters,
  type SortOptionId,
} from '../utils/format';
import { VehicleCard } from './VehicleCard';

interface SearchResultsViewProps {
  vehicles: Vehicle[];
  filters: SearchFilters;
  onChangeFilters: (next: SearchFilters) => void;
  onResetFilters: () => void;
  onViewDetails: (vehicle: Vehicle) => void;
  comparedIds: string[];
  onToggleCompare: (vehicleId: string) => void;
}

const SEGMENT_FILTERS: { id: 'ALL' | EVSegment; label: string }[] = [
  { id: 'ALL', label: 'All' },
  { id: '2W', label: '2W' },
  { id: '3W', label: '3W' },
  { id: '4W', label: '4W' },
];

export function SearchResultsView({
  vehicles,
  filters,
  onChangeFilters,
  onResetFilters,
  onViewDetails,
  comparedIds,
  onToggleCompare,
}: SearchResultsViewProps) {
  const results = filterAndSortVehicles(vehicles, filters);

  const hasActiveFilters =
    filters.query.trim() !== '' ||
    filters.segment !== 'ALL' ||
    filters.brand !== 'ALL' ||
    filters.budgetBand !== 'all' ||
    filters.rangeBand !== 'all' ||
    filters.minBudgetINR !== null ||
    filters.maxBudgetINR !== null ||
    filters.minRangeKm !== null;

  const isFourWheelerView = filters.segment === '4W';
  const activeBrandMeta = FOUR_WHEELER_BRANDS.find((b) => b.name === filters.brand);

  const headingTitle =
    filters.segment === '2W'
      ? 'Electric 2-Wheelers in India'
      : filters.segment === '3W'
      ? 'Electric 3-Wheelers in India'
      : filters.segment === '4W'
      ? filters.brand !== 'ALL'
        ? `${filters.brand} Electric Cars`
        : 'Electric Cars & SUVs by Brand'
      : 'Find Electric Vehicles in India';

  const handleSegmentChange = (segment: 'ALL' | EVSegment) => {
    onChangeFilters({
      ...filters,
      segment,
      brand: 'ALL',
    });
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16">
      {/* Header Row */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#BAE6FD]">
        <div>
          <p className="text-xs font-semibold text-[#0284C7] tracking-wide">
            {isFourWheelerView ? '4W Brand → Models Directory' : 'EV Finder & Catalog'}
          </p>
          <h1 className="mt-1 text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight">
            {headingTitle}
          </h1>
          <p className="mt-1.5 text-sm text-[#475569]">
            {isFourWheelerView && activeBrandMeta ? (
              <>
                {activeBrandMeta.tagline} &middot;{' '}
              </>
            ) : null}
            Showing{' '}
            <span className="font-mono font-semibold text-[#0F172A] tabular-nums">
              {results.length}
            </span>{' '}
            {results.length === 1 ? 'vehicle' : 'vehicles'} matching your criteria.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <label htmlFor="sort-ev-select" className="text-xs font-medium text-[#475569] whitespace-nowrap">
            Sort by
          </label>
          <select
            id="sort-ev-select"
            value={filters.sortBy}
            onChange={(e) =>
              onChangeFilters({ ...filters, sortBy: e.target.value as SortOptionId })
            }
            className="h-10 px-3 text-sm bg-white border border-[#BAE6FD] rounded-lg text-[#0F172A] focus:outline-none focus:border-[#0284C7] cursor-pointer"
          >
            <option value="newest">Newest Launch</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="range-desc">Range: High to Low</option>
          </select>
        </div>
      </div>

      {/* Brand-First Hierarchy Grid for 4-Wheelers (4W) */}
      {isFourWheelerView && (
        <div className="mt-6 bg-[#F0F9FF] border border-[#BAE6FD] rounded-2xl p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2">
              <Building2 className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />
              <h2 className="text-sm sm:text-base font-bold text-[#0F172A]">
                Select a 4W EV Brand in India
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onChangeFilters({ ...filters, brand: 'ALL' })}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                filters.brand === 'ALL'
                  ? 'bg-[#0284C7] text-white border-[#0284C7]'
                  : 'bg-white text-[#0369A1] border-[#BAE6FD] hover:bg-[#E0F2FE]'
              }`}
            >
              All Brands ({vehicles.filter((v) => v.segment === '4W').length})
            </button>
          </div>

          <div
            role="group"
            aria-label="Filter 4-wheelers by brand"
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3"
          >
            {FOUR_WHEELER_BRANDS.map((brand) => {
              const count = vehicles.filter(
                (v) => v.segment === '4W' && v.brand === brand.name
              ).length;
              const isSelected = filters.brand === brand.name;

              return (
                <button
                  key={brand.name}
                  type="button"
                  onClick={() =>
                    onChangeFilters({
                      ...filters,
                      brand: isSelected ? 'ALL' : brand.name,
                    })
                  }
                  aria-pressed={isSelected}
                  className={`flex flex-col text-left p-3.5 rounded-xl border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5E9] ${
                    isSelected
                      ? 'bg-[#0284C7] border-[#0284C7] text-white shadow-[0_8px_20px_rgba(2,132,199,0.28)]'
                      : 'bg-white border-[#BAE6FD] text-[#0F172A] hover:border-[#0284C7] hover:bg-[#E0F2FE]/40'
                  }`}
                >
                  <span className="text-sm font-bold leading-snug truncate w-full">
                    {brand.name}
                  </span>
                  <span
                    className={`mt-1 text-[11px] font-mono tabular-nums ${
                      isSelected ? 'text-[#E0F2FE]' : 'text-[#475569]'
                    }`}
                  >
                    {count} {count === 1 ? 'model' : 'models'} &middot; {brand.countryOrigin}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Filter Control Bar */}
      <div className="mt-6 bg-[#F0F9FF]/70 border border-[#BAE6FD] rounded-xl p-4 sm:p-5">
        <div className="flex items-center justify-between gap-4 mb-4">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0F172A]">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#0284C7]" aria-hidden="true" />
            <span>Filter Catalog</span>
          </div>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0284C7] hover:text-[#0369A1] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Clear Filters</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end">
          {/* Keyword */}
          <div className="lg:col-span-3">
            <label htmlFor="filter-keyword" className="block text-xs font-medium text-[#475569] mb-1.5">
              Keyword (Brand or Model)
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-[#0284C7] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
              <input
                id="filter-keyword"
                type="text"
                value={filters.query}
                onChange={(e) => onChangeFilters({ ...filters, query: e.target.value })}
                placeholder="Tata, Ather, Treo..."
                className="w-full h-10 pl-9 pr-3 text-sm bg-white border border-[#BAE6FD] rounded-lg text-[#0F172A] placeholder:text-[#64748B] focus:outline-none focus:border-[#0284C7]"
              />
            </div>
          </div>

          {/* EV Type Segmented Toggle */}
          <div className="lg:col-span-2">
            <span className="block text-xs font-medium text-[#475569] mb-1.5">
              EV Type
            </span>
            <div className="grid grid-cols-4 bg-white border border-[#BAE6FD] rounded-lg p-0.5 h-10">
              {SEGMENT_FILTERS.map((seg) => {
                const active = filters.segment === seg.id;
                return (
                  <button
                    key={seg.id}
                    type="button"
                    onClick={() => handleSegmentChange(seg.id)}
                    aria-pressed={active}
                    className={`text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                      active ? 'bg-[#0284C7] text-white' : 'text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    {seg.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Budget Preset */}
          <div className="lg:col-span-2">
            <label htmlFor="filter-budget-band" className="block text-xs font-medium text-[#475569] mb-1.5">
              Budget Bracket
            </label>
            <select
              id="filter-budget-band"
              value={filters.budgetBand}
              onChange={(e) =>
                onChangeFilters({
                  ...filters,
                  budgetBand: e.target.value as BudgetBandId,
                  minBudgetINR: null,
                  maxBudgetINR: null,
                })
              }
              className="w-full h-10 px-2.5 text-sm bg-white border border-[#BAE6FD] rounded-lg text-[#0F172A] focus:outline-none focus:border-[#0284C7] cursor-pointer"
            >
              {BUDGET_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Min / Max Custom Budget ₹ */}
          <div className="lg:col-span-3 grid grid-cols-2 gap-2">
            <div>
              <label htmlFor="filter-min-budget" className="block text-xs font-medium text-[#475569] mb-1.5">
                Min ₹
              </label>
              <input
                id="filter-min-budget"
                type="number"
                min={0}
                step={50000}
                value={filters.minBudgetINR ?? ''}
                onChange={(e) => {
                  const val = e.target.value === '' ? null : Number(e.target.value);
                  onChangeFilters({
                    ...filters,
                    budgetBand: 'all',
                    minBudgetINR: Number.isFinite(val) ? val : null,
                  });
                }}
                placeholder="e.g. 100000"
                className="w-full h-10 px-2.5 text-xs font-mono bg-white border border-[#BAE6FD] rounded-lg text-[#0F172A] placeholder:text-[#64748B] focus:outline-none focus:border-[#0284C7]"
              />
            </div>
            <div>
              <label htmlFor="filter-max-budget" className="block text-xs font-medium text-[#475569] mb-1.5">
                Max ₹
              </label>
              <input
                id="filter-max-budget"
                type="number"
                min={0}
                step={50000}
                value={filters.maxBudgetINR ?? ''}
                onChange={(e) => {
                  const val = e.target.value === '' ? null : Number(e.target.value);
                  onChangeFilters({
                    ...filters,
                    budgetBand: 'all',
                    maxBudgetINR: Number.isFinite(val) ? val : null,
                  });
                }}
                placeholder="e.g. 2000000"
                className="w-full h-10 px-2.5 text-xs font-mono bg-white border border-[#BAE6FD] rounded-lg text-[#0F172A] placeholder:text-[#64748B] focus:outline-none focus:border-[#0284C7]"
              />
            </div>
          </div>

          {/* Minimum Range */}
          <div className="lg:col-span-2">
            <label htmlFor="filter-min-range" className="block text-xs font-medium text-[#475569] mb-1.5">
              Range Filter
            </label>
            <select
              id="filter-min-range"
              value={filters.rangeBand}
              onChange={(e) =>
                onChangeFilters({
                  ...filters,
                  rangeBand: e.target.value as RangeBandId,
                  minRangeKm: null,
                })
              }
              className="w-full h-10 px-2.5 text-sm bg-white border border-[#BAE6FD] rounded-lg text-[#0F172A] focus:outline-none focus:border-[#0284C7] cursor-pointer"
            >
              {RANGE_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Results Grid or Empty State */}
      {results.length === 0 ? (
        <div className="mt-12 border border-dashed border-[#BAE6FD] rounded-xl bg-[#F0F9FF] py-16 px-6 text-center">
          <Search className="w-8 h-8 text-[#0284C7] mx-auto" aria-hidden="true" />
          <h2 className="mt-4 text-lg font-bold text-[#0F172A]">
            No electric vehicles match your filters
          </h2>
          <p className="mt-1.5 text-sm text-[#475569] max-w-md mx-auto">
            Try switching to All Brands, widening your ex-showroom budget range, or clearing the search keyword.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-lg transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Reset Filters</span>
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {results.map((vehicle) => (
            <VehicleCard
              key={vehicle.id}
              vehicle={vehicle}
              onViewDetails={onViewDetails}
              isCompared={comparedIds.includes(vehicle.id)}
              onToggleCompare={onToggleCompare}
            />
          ))}
        </div>
      )}
    </section>
  );
}
