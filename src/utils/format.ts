import type { EVSegment, Vehicle } from '@/data/vehicles';

export type BudgetBandId = 'all' | 'under-1l' | '1l-2l' | '2l-10l' | '10l-20l' | '20l-plus';
export type RangeBandId = 'all' | 'under-100' | '100-150' | '150-300' | '300-500' | '500-plus';
export type SortOptionId = 'newest' | 'price-asc' | 'price-desc' | 'range-desc';

export interface SearchFilters {
  query: string;
  segment: 'ALL' | EVSegment;
  brand: string; // 'ALL' or exact brand name (used in 4W Brand -> Models directory)
  budgetBand: BudgetBandId;
  rangeBand: RangeBandId;
  minBudgetINR: number | null;
  maxBudgetINR: number | null;
  minRangeKm: number | null;
  sortBy: SortOptionId;
}

export const DEFAULT_FILTERS: SearchFilters = {
  query: '',
  segment: 'ALL',
  brand: 'ALL',
  budgetBand: 'all',
  rangeBand: 'all',
  minBudgetINR: null,
  maxBudgetINR: null,
  minRangeKm: null,
  sortBy: 'newest',
};

export const BUDGET_OPTIONS: { id: BudgetBandId; label: string; min: number | null; max: number | null }[] = [
  { id: 'all', label: 'Any Budget', min: null, max: null },
  { id: 'under-1l', label: 'Under ₹1 Lakh', min: 0, max: 100000 },
  { id: '1l-2l', label: '₹1L – ₹2L', min: 100000, max: 200000 },
  { id: '2l-10l', label: '₹2L – ₹10L', min: 200000, max: 1000000 },
  { id: '10l-20l', label: '₹10L – ₹20L', min: 1000000, max: 2000000 },
  { id: '20l-plus', label: '₹20L+', min: 2000000, max: null },
];

export const RANGE_OPTIONS: { id: RangeBandId; label: string; min: number | null; max: number | null }[] = [
  { id: 'all', label: 'Any Range', min: null, max: null },
  { id: 'under-100', label: 'Under 100 km', min: 0, max: 100 },
  { id: '100-150', label: '100 – 150 km', min: 100, max: 150 },
  { id: '150-300', label: '150 – 300 km', min: 150, max: 300 },
  { id: '300-500', label: '300 – 500 km', min: 300, max: 500 },
  { id: '500-plus', label: '500+ km', min: 500, max: null },
];

export function formatINRPrice(amount: number): string {
  if (amount >= 100000) {
    const lakhs = amount / 100000;
    const formatted = lakhs % 1 === 0 ? lakhs.toFixed(0) : lakhs.toFixed(2).replace(/0$/, '');
    return `₹${formatted} Lakh`;
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatExactINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getSegmentFullName(segment: EVSegment): string {
  switch (segment) {
    case '2W':
      return '2-Wheeler';
    case '3W':
      return '3-Wheeler';
    case '4W':
      return '4-Wheeler';
  }
}

export function filterAndSortVehicles(vehicles: Vehicle[], filters: SearchFilters): Vehicle[] {
  const normalizedQuery = filters.query.trim().toLowerCase();
  const budgetMeta = BUDGET_OPTIONS.find((b) => b.id === filters.budgetBand);
  const rangeMeta = RANGE_OPTIONS.find((r) => r.id === filters.rangeBand);

  const effectiveMinBudget = filters.minBudgetINR ?? budgetMeta?.min ?? null;
  const effectiveMaxBudget = filters.maxBudgetINR ?? budgetMeta?.max ?? null;
  const effectiveMinRange = filters.minRangeKm ?? rangeMeta?.min ?? null;
  const effectiveMaxRange = filters.minRangeKm !== null ? null : (rangeMeta?.max ?? null);

  const filtered = vehicles.filter((v) => {
    if (filters.segment !== 'ALL' && v.segment !== filters.segment) {
      return false;
    }

    if (filters.brand && filters.brand !== 'ALL' && v.brand !== filters.brand) {
      return false;
    }

    if (normalizedQuery) {
      const searchable = `${v.brand} ${v.model} ${v.name} ${v.bodyStyle} ${v.variantHighlight} ${v.segment}`.toLowerCase();
      if (!searchable.includes(normalizedQuery)) {
        return false;
      }
    }

    if (effectiveMinBudget !== null && v.priceExShowroomINR < effectiveMinBudget) {
      return false;
    }
    if (effectiveMaxBudget !== null && v.priceExShowroomINR > effectiveMaxBudget) {
      return false;
    }

    if (effectiveMinRange !== null && v.claimedRangeKm < effectiveMinRange) {
      return false;
    }
    if (effectiveMaxRange !== null && v.claimedRangeKm > effectiveMaxRange) {
      return false;
    }

    return true;
  });

  return [...filtered].sort((a, b) => {
    switch (filters.sortBy) {
      case 'price-asc':
        return a.priceExShowroomINR - b.priceExShowroomINR;
      case 'price-desc':
        return b.priceExShowroomINR - a.priceExShowroomINR;
      case 'range-desc':
        return b.claimedRangeKm - a.claimedRangeKm;
      case 'newest':
      default:
        return b.launchDate.localeCompare(a.launchDate);
    }
  });
}

export interface OnRoadBreakdown {
  exShowroom: number;
  registrationAndRto: number;
  insuranceEstimate: number;
  tcsOrHandling: number;
  totalEstimate: number;
  note: string;
}

export function calculateOnRoadEstimate(vehicle: Vehicle, stateName: string): OnRoadBreakdown {
  const ex = vehicle.priceExShowroomINR;
  // Many Indian states waive EV road tax; modest registration/green cess kept as estimate.
  const lowTaxStates = ['Delhi', 'Maharashtra', 'Karnataka', 'Tamil Nadu', 'Uttar Pradesh'];
  const rtoRate = lowTaxStates.includes(stateName) ? 0.01 : 0.025;
  const registrationAndRto = Math.round(ex * rtoRate) + (vehicle.segment === '4W' ? 1800 : 800);
  const insuranceRate = vehicle.segment === '4W' ? 0.042 : vehicle.segment === '3W' ? 0.055 : 0.068;
  const insuranceEstimate = Math.round(ex * insuranceRate);
  const tcsOrHandling = ex >= 1000000 ? Math.round(ex * 0.01) : 0;

  return {
    exShowroom: ex,
    registrationAndRto,
    insuranceEstimate,
    tcsOrHandling,
    totalEstimate: ex + registrationAndRto + insuranceEstimate + tcsOrHandling,
    note: `Indicative estimate for ${stateName}. State EV subsidies, dealer insurance bundles, and fast-charger accessories may alter the final invoice.`,
  };
}
