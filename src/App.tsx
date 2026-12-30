import { useEffect, useMemo, useState } from 'react';
import { VEHICLES, type EVSegment, type Vehicle } from '@/data/vehicles';
import { EV_NEWS } from '@/data/news';
import {
  DEFAULT_FILTERS,
  type BudgetBandId,
  type RangeBandId,
  type SearchFilters,
} from './utils/format';
import { Header, type AppView } from './components/Header';
import { HeroFinder } from './components/HeroFinder';
import { FeaturedLaunchesSection } from './components/FeaturedLaunchesSection';
import { NewsSection } from './components/NewsSection';
import { SegmentBrowseSection } from './components/SegmentBrowseSection';
import { AdSlot } from './components/AdSlot';
import { SearchResultsView } from './components/SearchResultsView';
import { ProductDetailView } from './components/ProductDetailView';
import { SearchModal } from './components/SearchModal';
import { CompareTray } from './components/CompareTray';
import { ChargingMapView } from './components/ChargingMapView';
import { Footer } from './components/Footer';

const COMPARE_STORAGE_KEY = 'evbuddy_compare_ids_v1';
const MAX_COMPARE_ITEMS = 3;

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('home');
  const [filters, setFilters] = useState<SearchFilters>(DEFAULT_FILTERS);
  const [selectedVehicleId, setSelectedVehicleId] = useState<string | null>(null);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [compareNotice, setCompareNotice] = useState<string | null>(null);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  const [comparedIds, setComparedIds] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(COMPARE_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed)
        ? parsed.filter((id): id is string => typeof id === 'string').slice(0, MAX_COMPARE_ITEMS)
        : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(comparedIds));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [comparedIds]);

  useEffect(() => {
    if (!compareNotice) return;
    const timer = window.setTimeout(() => setCompareNotice(null), 2800);
    return () => window.clearTimeout(timer);
  }, [compareNotice]);

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateHome = () => {
    setActiveView('home');
    setSelectedVehicleId(null);
    scrollToTop();
  };

  const handleNavigateSearch = (segment: 'ALL' | EVSegment = 'ALL', brand = 'ALL') => {
    setFilters({ ...DEFAULT_FILTERS, segment, brand });
    setSelectedVehicleId(null);
    setActiveView('search');
    scrollToTop();
  };

  const handleNavigateNews = () => {
    setSelectedVehicleId(null);
    setActiveView('news');
    scrollToTop();
  };

  const handleNavigateCharging = () => {
    setSelectedVehicleId(null);
    setActiveView('charging');
    scrollToTop();
  };

  const handleHeroSearch = (params: {
    query: string;
    segment: 'ALL' | EVSegment;
    budgetBand: BudgetBandId;
    rangeBand: RangeBandId;
  }) => {
    setFilters({
      ...DEFAULT_FILTERS,
      query: params.query,
      segment: params.segment,
      brand: 'ALL',
      budgetBand: params.budgetBand,
      rangeBand: params.rangeBand,
    });
    setSelectedVehicleId(null);
    setActiveView('search');
    scrollToTop();
  };

  const handleModalApplySearch = (query: string, segment: 'ALL' | EVSegment) => {
    setFilters({
      ...DEFAULT_FILTERS,
      query,
      segment,
      brand: 'ALL',
    });
    setSelectedVehicleId(null);
    setActiveView('search');
    scrollToTop();
  };

  const handleViewDetails = (vehicle: Vehicle) => {
    setSelectedVehicleId(vehicle.id);
    setActiveView('detail');
    scrollToTop();
  };

  const handleToggleCompare = (vehicleId: string) => {
    setComparedIds((prev) => {
      if (prev.includes(vehicleId)) {
        return prev.filter((id) => id !== vehicleId);
      }
      if (prev.length >= MAX_COMPARE_ITEMS) {
        setCompareNotice('You can compare up to 3 vehicles at once. Remove one to add another.');
        return prev;
      }
      return [...prev, vehicleId];
    });
  };

  const selectedVehicle = useMemo(
    () => VEHICLES.find((v) => v.id === selectedVehicleId) ?? null,
    [selectedVehicleId]
  );

  const comparedVehicles = useMemo(
    () =>
      comparedIds
        .map((id) => VEHICLES.find((v) => v.id === id))
        .filter((v): v is Vehicle => Boolean(v)),
    [comparedIds]
  );

  const relatedVehicles = useMemo(() => {
    if (!selectedVehicle) return [];
    return VEHICLES.filter(
      (v) => v.segment === selectedVehicle.segment && v.id !== selectedVehicle.id
    );
  }, [selectedVehicle]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F172A]">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Header
        activeView={activeView}
        activeSegment={filters.segment}
        onNavigateHome={handleNavigateHome}
        onNavigateSearch={(seg) => handleNavigateSearch(seg, 'ALL')}
        onNavigateNews={handleNavigateNews}
        onNavigateCharging={handleNavigateCharging}
        onOpenSearchModal={() => setSearchModalOpen(true)}
      />

      <main className="flex-1">
        {activeView === 'home' && (
          <>
            <HeroFinder onSearchSubmit={handleHeroSearch} />

            <FeaturedLaunchesSection
              vehicles={VEHICLES}
              comparedIds={comparedIds}
              onToggleCompare={handleToggleCompare}
              onViewDetails={handleViewDetails}
              onViewAll={() => handleNavigateSearch('ALL', 'ALL')}
            />

            <AdSlot
              slotLabel="EVBuddy Home Feed — Partner Dealership & Financing Banner"
              className="my-4"
            />

            <NewsSection articles={EV_NEWS} />

            <SegmentBrowseSection
              vehicles={VEHICLES}
              onSelectSegment={(segment, brand) => handleNavigateSearch(segment, brand ?? 'ALL')}
            />

            <AdSlot
              slotLabel="EVBuddy Home Footer — EV Home Charger & Insurance Banner"
              className="mt-12"
            />
          </>
        )}

        {activeView === 'search' && (
          <>
            <SearchResultsView
              vehicles={VEHICLES}
              filters={filters}
              onChangeFilters={setFilters}
              onResetFilters={() => setFilters(DEFAULT_FILTERS)}
              onViewDetails={handleViewDetails}
              comparedIds={comparedIds}
              onToggleCompare={handleToggleCompare}
            />
            <AdSlot
              slotLabel="EVBuddy Search Results — Responsive Display Ad Slot"
              className="mb-8"
            />
          </>
        )}

        {activeView === 'detail' && selectedVehicle && (
          <ProductDetailView
            vehicle={selectedVehicle}
            isCompared={comparedIds.includes(selectedVehicle.id)}
            onToggleCompare={handleToggleCompare}
            onBackToSearch={() => {
              setActiveView('search');
              scrollToTop();
            }}
            relatedVehicles={relatedVehicles}
            onSelectVehicle={handleViewDetails}
          />
        )}

        {activeView === 'news' && (
          <>
            <NewsSection articles={EV_NEWS} isStandalonePage />
            <AdSlot
              slotLabel="EVBuddy News Desk — Sponsored Automotive Banner Slot"
              className="mb-8"
            />
          </>
        )}

        {activeView === 'charging' && (
          <ChargingMapView onExploreEVs={() => handleNavigateSearch('4W', 'ALL')} />
        )}
      </main>

      <Footer
        onNavigateHome={handleNavigateHome}
        onNavigateSearch={handleNavigateSearch}
        onNavigateNews={handleNavigateNews}
        onNavigateCharging={handleNavigateCharging}
      />

      <SearchModal
        isOpen={searchModalOpen}
        vehicles={VEHICLES}
        onClose={() => setSearchModalOpen(false)}
        onSelectVehicle={handleViewDetails}
        onApplySearch={handleModalApplySearch}
      />

      <CompareTray
        comparedVehicles={comparedVehicles}
        onRemove={(id) => setComparedIds((prev) => prev.filter((item) => item !== id))}
        onClearAll={() => setComparedIds([])}
        onViewDetails={handleViewDetails}
      />

      {compareNotice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-20 right-4 z-50 bg-[#0F172A] text-white text-xs font-medium px-4 py-3 rounded-lg shadow-xl border border-[#0284C7] max-w-xs"
        >
          {compareNotice}
        </div>
      )}
    </div>
  );
}
