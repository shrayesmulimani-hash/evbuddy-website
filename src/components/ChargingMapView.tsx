import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  AlertCircle,
  Clock,
  ExternalLink,
  Filter,
  Loader2,
  MapPin,
  Navigation,
  PlugZap,
  RefreshCw,
  Zap,
} from 'lucide-react';
import { AdSlot } from './AdSlot';

interface ChargingMapViewProps {
  onExploreEVs: () => void;
}

type StationStatus = 'active' | 'verify' | 'out-of-service';
type ConnectorFilter = 'CCS2' | 'Type 2' | 'LECCS' | 'CHAdeMO';
type PowerFilter = 'ALL' | '30' | '60' | '120';

interface NormalizedConnector {
  label: ConnectorFilter | 'Other';
  rawType: string;
  maxKw: number;
  count: number;
  availableCount: number | null;
}

interface ChargingStation {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  status: StationStatus;
  statusLabel: string;
  hoursLabel: string;
  connectors: NormalizedConnector[];
  maxPowerKw: number;
  mapsUrl: string;
}

interface CityPreset {
  id: string;
  label: string;
  query: string;
  center: { lat: number; lng: number };
  zoom: number;
}

// Geographic viewport presets for quick-jump camera positioning.
// All station records are fetched live from Google Maps Places API (New).
const CITY_PRESETS: CityPreset[] = [
  {
    id: 'bengaluru',
    label: 'Bengaluru',
    query: 'EV charging station in Bengaluru, Karnataka, India',
    center: { lat: 12.9716, lng: 77.5946 },
    zoom: 12,
  },
  {
    id: 'hubballi',
    label: 'Hubballi',
    query: 'EV charging station in Hubballi, Karnataka, India',
    center: { lat: 15.3647, lng: 75.124 },
    zoom: 13,
  },
  {
    id: 'dharwad',
    label: 'Dharwad',
    query: 'EV charging station in Dharwad, Karnataka, India',
    center: { lat: 15.4589, lng: 75.0078 },
    zoom: 13,
  },
  {
    id: 'gadag',
    label: 'Gadag',
    query: 'EV charging station near Gadag, Karnataka, India',
    center: { lat: 15.4319, lng: 75.6355 },
    zoom: 12,
  },
];

const CONNECTOR_OPTIONS: ConnectorFilter[] = ['CCS2', 'Type 2', 'LECCS', 'CHAdeMO'];
const POWER_OPTIONS: { id: PowerFilter; label: string }[] = [
  { id: 'ALL', label: 'Any Power' },
  { id: '30', label: '30 kW+' },
  { id: '60', label: '60 kW+' },
  { id: '120', label: '120 kW+' },
];

const PIN_STYLES: Record<
  StationStatus,
  { background: string; borderColor: string; glyphColor: string; badgeClass: string; text: string }
> = {
  active: {
    background: '#16A34A',
    borderColor: '#14532D',
    glyphColor: '#FFFFFF',
    badgeClass: 'bg-green-50 text-green-800 border-green-200',
    text: 'Active / Available',
  },
  verify: {
    background: '#D97706',
    borderColor: '#78350F',
    glyphColor: '#FFFFFF',
    badgeClass: 'bg-amber-50 text-amber-900 border-amber-200',
    text: 'Open (Verify Status)',
  },
  'out-of-service': {
    background: '#DC2626',
    borderColor: '#7F1D1D',
    glyphColor: '#FFFFFF',
    badgeClass: 'bg-red-50 text-red-800 border-red-200',
    text: 'Out of Service',
  },
};

function mapConnectorType(rawType: string): ConnectorFilter | 'Other' {
  const upper = rawType.toUpperCase();
  if (upper.includes('CCS_COMBO_2') || upper.includes('CCS2')) return 'CCS2';
  if (upper.includes('TYPE_2')) return 'Type 2';
  if (upper.includes('CHADEMO')) return 'CHAdeMO';
  if (upper.includes('LECCS') || upper.includes('GB_T') || upper.includes('LIGHT')) return 'LECCS';
  return 'Other';
}

function formatRawConnector(rawType: string): string {
  const mapped = mapConnectorType(rawType);
  if (mapped !== 'Other') return mapped;
  return rawType
    .replace(/^EV_CONNECTOR_TYPE_/i, '')
    .replace(/_/g, ' ')
    .trim() || 'Standard EV';
}

interface EvConnectorAggregationLike {
  type?: string | null;
  maxChargeRateKw?: number | null;
  count?: number | null;
  availableCount?: number | null;
}

interface PlaceResultLike {
  id?: string | null;
  displayName?: string | null;
  formattedAddress?: string | null;
  location?: { lat: (() => number) | number; lng: (() => number) | number } | null;
  businessStatus?: string | null;
  regularOpeningHours?: { weekdayDescriptions?: string[] | null } | null;
  evChargeOptions?: { connectorAggregation?: EvConnectorAggregationLike[] | null } | null;
  googleMapsURI?: string | null;
}

function normalizePlaceToStation(place: PlaceResultLike): ChargingStation | null {
  const loc = place.location;
  if (!loc) return null;

  const lat = typeof loc.lat === 'function' ? loc.lat() : Number(loc.lat);
  const lng = typeof loc.lng === 'function' ? loc.lng() : Number(loc.lng);
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;

  const evOptions = place.evChargeOptions;
  const rawAgg = evOptions?.connectorAggregation ?? [];
  const connectors: NormalizedConnector[] = rawAgg.map((agg: EvConnectorAggregationLike) => ({
    label: mapConnectorType(String(agg.type ?? '')),
    rawType: formatRawConnector(String(agg.type ?? '')),
    maxKw: Math.round(Number(agg.maxChargeRateKw ?? 0)),
    count: Number(agg.count ?? 0),
    availableCount: typeof agg.availableCount === 'number' ? agg.availableCount : null,
  }));

  const maxPowerKw = connectors.reduce((max, c) => Math.max(max, c.maxKw), 0);
  const hasAvailablePort = connectors.some((c) => c.availableCount !== null && c.availableCount > 0);

  const bStatus = String(place.businessStatus ?? '').toUpperCase();
  let status: StationStatus = 'verify';
  if (bStatus === 'CLOSED_PERMANENTLY' || bStatus === 'CLOSED_TEMPORARILY') {
    status = 'out-of-service';
  } else if (hasAvailablePort || (bStatus === 'OPERATIONAL' && connectors.length > 0 && connectors.every((c) => c.availableCount !== 0))) {
    status = 'active';
  } else if (bStatus === 'OPERATIONAL') {
    status = 'verify';
  }

  // Safely derive opening hours string if provided by Google Places
  let hoursLabel = 'Hours not listed — verify before travel';
  const regHours = place.regularOpeningHours;
  if (regHours?.weekdayDescriptions && regHours.weekdayDescriptions.length > 0) {
    const todayIdx = (new Date().getDay() + 6) % 7; // Mon = 0 .. Sun = 6
    hoursLabel = regHours.weekdayDescriptions[todayIdx] || regHours.weekdayDescriptions[0];
  }

  const mapsUrl =
    place.googleMapsURI ||
    `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${lat},${lng}`)}`;

  return {
    id: place.id || `${lat}-${lng}`,
    name: place.displayName || 'EV Charging Station',
    address: place.formattedAddress || 'Karnataka, India',
    lat,
    lng,
    status,
    statusLabel: PIN_STYLES[status].text,
    hoursLabel,
    connectors,
    maxPowerKw,
    mapsUrl,
  };
}

interface MapCanvasControllerProps {
  selectedCity: CityPreset;
  refreshNonce: number;
  selectedConnectors: ConnectorFilter[];
  powerFilter: PowerFilter;
  activeOnly: boolean;
  selectedStationId: string | null;
  onSelectStation: (station: ChargingStation | null) => void;
  onStationsLoaded: (stations: ChargingStation[], cityId: string) => void;
  onLoadingChange: (loading: boolean) => void;
  onErrorChange: (error: string | null) => void;
  filteredStations: ChargingStation[];
}

function MapCanvasController({
  selectedCity,
  refreshNonce,
  selectedStationId,
  onSelectStation,
  onStationsLoaded,
  onLoadingChange,
  onErrorChange,
  filteredStations,
}: MapCanvasControllerProps) {
  const map = useMap();
  const placesLibrary = useMapsLibrary('places');

  const lastFetchedKeyRef = useRef<string>('');
  const onLoadedRef = useRef(onStationsLoaded);
  const onLoadingRef = useRef(onLoadingChange);
  const onErrorRef = useRef(onErrorChange);

  onLoadedRef.current = onStationsLoaded;
  onLoadingRef.current = onLoadingChange;
  onErrorRef.current = onErrorChange;

  // Move map camera when city preset changes
  useEffect(() => {
    if (!map) return;
    map.panTo(selectedCity.center);
    map.setZoom(selectedCity.zoom);
  }, [map, selectedCity.center.lat, selectedCity.center.lng, selectedCity.zoom]);

  // Fetch live EV charging stations using Places API (New) Place.searchByText
  useEffect(() => {
    if (!placesLibrary) return;
    const requestKey = `${selectedCity.id}:${refreshNonce}`;
    if (lastFetchedKeyRef.current === requestKey) return;

    let cancelled = false;
    onLoadingRef.current(true);
    onErrorRef.current(null);

    const request = {
      textQuery: selectedCity.query,
      includedType: 'electric_vehicle_charging_station',
      locationBias: {
        center: { lat: selectedCity.center.lat, lng: selectedCity.center.lng },
        radius: 25000,
      },
      fields: [
        'id',
        'displayName',
        'formattedAddress',
        'location',
        'businessStatus',
        'regularOpeningHours',
        'evChargeOptions',
        'googleMapsURI',
      ],
      maxResultCount: 20,
      region: 'IN',
      language: 'en',
    };

    placesLibrary.Place.searchByText(request)
      .then((response: { places?: PlaceResultLike[] }) => {
        if (cancelled) return;
        lastFetchedKeyRef.current = requestKey;
        const places = response?.places ?? [];
        const normalized = places
          .map(normalizePlaceToStation)
          .filter((s: ChargingStation | null): s is ChargingStation => s !== null);
        onLoadedRef.current(normalized, selectedCity.id);
        onLoadingRef.current(false);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        lastFetchedKeyRef.current = requestKey;
        onLoadingRef.current(false);
        const msg = err instanceof Error ? err.message : String(err);
        if (
          msg.includes('429') ||
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.includes('Quota')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
          onErrorRef.current('Live station lookup quota reached. Please try again shortly.');
        } else {
          onErrorRef.current('Unable to fetch live EV charging stations for this city right now.');
        }
      });

    return () => {
      cancelled = true;
    };
  }, [
    placesLibrary,
    selectedCity.id,
    selectedCity.query,
    selectedCity.center.lat,
    selectedCity.center.lng,
    refreshNonce,
  ]);

  const activeStation = filteredStations.find((s) => s.id === selectedStationId) ?? null;

  return (
    <GoogleMap
      defaultCenter={selectedCity.center}
      defaultZoom={selectedCity.zoom}
      mapId="DEMO_MAP_ID"
      gestureHandling="greedy"
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      className="w-full h-full"
    >
      {filteredStations.map((station) => {
        const pinStyle = PIN_STYLES[station.status];
        const isSelected = station.id === selectedStationId;

        return (
          <AdvancedMarker
            key={station.id}
            position={{ lat: station.lat, lng: station.lng }}
            title={`${station.name} — ${station.statusLabel}`}
            onClick={() => onSelectStation(station)}
            zIndex={isSelected ? 20 : 1}
          >
            <Pin
              background={pinStyle.background}
              borderColor={pinStyle.borderColor}
              glyphColor={pinStyle.glyphColor}
              scale={isSelected ? 1.25 : 1}
            />
          </AdvancedMarker>
        );
      })}

      {activeStation && (
        <InfoWindow
          position={{ lat: activeStation.lat, lng: activeStation.lng }}
          onCloseClick={() => onSelectStation(null)}
          pixelOffset={[0, -38]}
        >
          <div className="max-w-[260px] p-1 font-sans text-[#0F172A]">
            <div className="flex items-center justify-between gap-2 mb-1">
              <span
                className={`inline-block px-2 py-0.5 text-[10px] font-bold rounded border ${PIN_STYLES[activeStation.status].badgeClass}`}
              >
                {activeStation.statusLabel}
              </span>
              {activeStation.maxPowerKw > 0 && (
                <span className="text-[11px] font-mono font-semibold text-[#0284C7] tabular-nums">
                  Up to {activeStation.maxPowerKw} kW
                </span>
              )}
            </div>
            <h3 className="text-sm font-bold text-[#0F172A] leading-snug">
              {activeStation.name}
            </h3>
            <p className="mt-1 text-xs text-[#475569] leading-snug">
              {activeStation.address}
            </p>
            {activeStation.connectors.length > 0 && (
              <div className="mt-2 pt-2 border-t border-slate-100 space-y-1">
                {activeStation.connectors.slice(0, 4).map((c, idx) => (
                  <div key={idx} className="flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-[#0F172A]">{c.rawType}</span>
                    <span className="font-mono text-[#475569] tabular-nums">
                      {c.maxKw > 0 ? `${c.maxKw} kW` : 'Standard'}
                      {c.count > 0 ? ` · ${c.count} port${c.count > 1 ? 's' : ''}` : ''}
                    </span>
                  </div>
                ))}
              </div>
            )}
            <a
              href={activeStation.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-lg transition-colors"
            >
              <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Open in Google Maps</span>
            </a>
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  );
}

export function ChargingMapView({ onExploreEVs }: ChargingMapViewProps) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  const [selectedCityId, setSelectedCityId] = useState<string>('bengaluru');
  const [selectedConnectors, setSelectedConnectors] = useState<ConnectorFilter[]>([]);
  const [powerFilter, setPowerFilter] = useState<PowerFilter>('ALL');
  const [activeOnly, setActiveOnly] = useState<boolean>(false);

  const [stationsByCity, setStationsByCity] = useState<Record<string, ChargingStation[]>>({});
  const [selectedStationId, setSelectedStationId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [refreshNonce, setRefreshNonce] = useState<number>(0);

  const selectedCity =
    CITY_PRESETS.find((c) => c.id === selectedCityId) ?? CITY_PRESETS[0];
  const rawStations = stationsByCity[selectedCity.id] ?? [];

  const handleStationsLoaded = useCallback((stations: ChargingStation[], cityId: string) => {
    setStationsByCity((prev) => ({ ...prev, [cityId]: stations }));
  }, []);

  const toggleConnector = (conn: ConnectorFilter) => {
    setSelectedConnectors((prev) =>
      prev.includes(conn) ? prev.filter((item) => item !== conn) : [...prev, conn]
    );
  };

  const filteredStations = useMemo(() => {
    return rawStations.filter((station) => {
      if (activeOnly && station.status !== 'active') {
        return false;
      }

      if (powerFilter !== 'ALL') {
        const minKw = Number(powerFilter);
        if (station.maxPowerKw < minKw) {
          return false;
        }
      }

      if (selectedConnectors.length > 0) {
        const hasMatch = station.connectors.some(
          (c) => c.label !== 'Other' && selectedConnectors.includes(c.label)
        );
        if (!hasMatch) {
          return false;
        }
      }

      return true;
    });
  }, [rawStations, activeOnly, powerFilter, selectedConnectors]);

  const activeStation =
    filteredStations.find((s) => s.id === selectedStationId) ?? null;

  const hasFilters =
    selectedConnectors.length > 0 || powerFilter !== 'ALL' || activeOnly;

  const clearMapFilters = () => {
    setSelectedConnectors([]);
    setPowerFilter('ALL');
    setActiveOnly(false);
  };

  return (
    <div className="bg-white">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#BAE6FD]">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#0284C7] tracking-wide">
              Karnataka &amp; India Charging Network
            </p>
            <h1 className="mt-1.5 text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight">
              Interactive EV Charging Points Map
            </h1>
            <p className="mt-2 text-sm sm:text-base text-[#475569]">
              Explore live EV charging stations powered by Google Maps across Gadag, Hubballi, Dharwad, and Bengaluru.
            </p>
          </div>

          {/* City Quick-Jump Selector */}
          <div className="flex flex-wrap items-center gap-1.5 bg-[#F0F9FF] border border-[#BAE6FD] p-1 rounded-xl shrink-0">
            {CITY_PRESETS.map((city) => {
              const active = city.id === selectedCityId;
              return (
                <button
                  key={city.id}
                  type="button"
                  onClick={() => {
                    setSelectedCityId(city.id);
                    setSelectedStationId(null);
                  }}
                  aria-pressed={active}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#0284C7] text-white shadow-sm'
                      : 'text-[#475569] hover:text-[#0F172A] hover:bg-white'
                  }`}
                >
                  {city.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Filter Chips Toolbar */}
        <div className="mt-5 bg-[#F0F9FF] border border-[#BAE6FD] rounded-xl p-4 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F172A]">
              <Filter className="w-3.5 h-3.5 text-[#0284C7]" aria-hidden="true" />
              <span>Connectors:</span>
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              {CONNECTOR_OPTIONS.map((conn) => {
                const selected = selectedConnectors.includes(conn);
                return (
                  <button
                    key={conn}
                    type="button"
                    onClick={() => toggleConnector(conn)}
                    aria-pressed={selected}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-full border transition-colors cursor-pointer ${
                      selected
                        ? 'bg-[#0284C7] border-[#0284C7] text-white'
                        : 'bg-white border-[#BAE6FD] text-[#0F172A] hover:border-[#0284C7]'
                    }`}
                  >
                    {conn}
                  </button>
                );
              })}
            </div>

            <span className="hidden sm:inline text-[#BAE6FD]">|</span>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-bold text-[#0F172A]">Power:</span>
              {POWER_OPTIONS.map((opt) => {
                const selected = powerFilter === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPowerFilter(opt.id)}
                    aria-pressed={selected}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-full border transition-colors cursor-pointer ${
                      selected
                        ? 'bg-[#0F172A] border-[#0F172A] text-white'
                        : 'bg-white border-[#BAE6FD] text-[#475569] hover:border-[#0284C7] hover:text-[#0F172A]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setActiveOnly((prev) => !prev)}
              aria-pressed={activeOnly}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-bold rounded-full border transition-colors cursor-pointer ${
                activeOnly
                  ? 'bg-green-600 border-green-700 text-white'
                  : 'bg-white border-[#BAE6FD] text-[#0F172A] hover:bg-green-50'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${activeOnly ? 'bg-white' : 'bg-green-600'}`}
                aria-hidden="true"
              />
              <span>Active Only</span>
            </button>

            {hasFilters && (
              <button
                type="button"
                onClick={clearMapFilters}
                className="text-xs font-semibold text-[#0284C7] hover:underline cursor-pointer"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Pin Legend Strip */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-[#475569]">
          <div className="flex flex-wrap items-center gap-5">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#16A34A]" aria-hidden="true" />
              <span>Green: Active / Available</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#D97706]" aria-hidden="true" />
              <span>Amber: Open (Verify status)</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#DC2626]" aria-hidden="true" />
              <span>Red: Out of service</span>
            </span>
          </div>

          <span className="font-mono text-[#0F172A] tabular-nums">
            {isLoading
              ? `Searching ${selectedCity.label}...`
              : `${filteredStations.length} station${filteredStations.length === 1 ? '' : 's'} shown`}
          </span>
        </div>

        {/* Main Interactive Map + Station Sidebar */}
        <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Map Container (Explicit CSS Height — CF2) */}
          <div className="lg:col-span-8 relative h-[480px] sm:h-[540px] lg:h-[600px] rounded-2xl overflow-hidden border-2 border-[#BAE6FD] bg-[#F0F9FF]">
            {apiKey ? (
              <APIProvider apiKey={apiKey} libraries={['places', 'marker']} region="IN" language="en">
                <MapCanvasController
                  selectedCity={selectedCity}
                  refreshNonce={refreshNonce}
                  selectedConnectors={selectedConnectors}
                  powerFilter={powerFilter}
                  activeOnly={activeOnly}
                  selectedStationId={selectedStationId}
                  onSelectStation={(st) => setSelectedStationId(st?.id ?? null)}
                  onStationsLoaded={handleStationsLoaded}
                  onLoadingChange={setIsLoading}
                  onErrorChange={setLoadError}
                  filteredStations={filteredStations}
                />
              </APIProvider>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                <MapPin className="w-10 h-10 text-[#0284C7] mb-3" />
                <h2 className="text-lg font-bold text-[#0F172A]">
                  Google Maps API key not configured
                </h2>
                <p className="mt-2 text-sm text-[#475569] max-w-md">
                  Enable Google Maps Platform in AI Studio settings to load interactive EV charging stations for {selectedCity.label}.
                </p>
              </div>
            )}

            {/* Loading Overlay Pill */}
            {isLoading && (
              <div className="absolute top-3 left-1/2 -translate-x-1/2 bg-white/95 border border-[#BAE6FD] shadow-md rounded-full px-4 py-2 inline-flex items-center gap-2 text-xs font-semibold text-[#0F172A] pointer-events-none">
                <Loader2 className="w-3.5 h-3.5 text-[#0284C7] animate-spin" aria-hidden="true" />
                <span>Loading charging stations in {selectedCity.label}...</span>
              </div>
            )}

            {/* Error Overlay */}
            {loadError && !isLoading && (
              <div className="absolute bottom-4 left-4 right-4 bg-white border border-red-200 rounded-xl p-4 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-2.5 text-xs text-red-800">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                  <span>{loadError}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setRefreshNonce((n) => n + 1)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-lg shrink-0 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Retry</span>
                </button>
              </div>
            )}
          </div>

          {/* Station Directory / Selected Station Detail Card */}
          <aside className="lg:col-span-4 border border-[#BAE6FD] rounded-2xl bg-[#F0F9FF]/50 flex flex-col h-[480px] sm:h-[540px] lg:h-[600px] overflow-hidden">
            <div className="px-5 py-4 border-b border-[#BAE6FD] bg-white flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <PlugZap className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />
                <h2 className="text-sm font-bold text-[#0F172A]">
                  {selectedCity.label} Stations
                </h2>
              </div>
              <span className="text-xs font-mono text-[#0284C7] tabular-nums">
                {filteredStations.length} found
              </span>
            </div>

            {/* Active Station Highlight Drawer */}
            {activeStation && (
              <div className="p-4 bg-white border-b-2 border-[#0EA5E9]">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`px-2 py-0.5 text-[10px] font-bold rounded border ${PIN_STYLES[activeStation.status].badgeClass}`}
                  >
                    {activeStation.statusLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedStationId(null)}
                    className="text-xs font-semibold text-[#475569] hover:text-[#0F172A] cursor-pointer"
                  >
                    All List
                  </button>
                </div>

                <h3 className="mt-2 text-base font-bold text-[#0F172A] leading-snug">
                  {activeStation.name}
                </h3>
                <p className="mt-1 text-xs text-[#475569] leading-relaxed">
                  {activeStation.address}
                </p>

                <div className="mt-3 flex items-start gap-2 text-xs text-[#475569]">
                  <Clock className="w-3.5 h-3.5 text-[#0284C7] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{activeStation.hoursLabel}</span>
                </div>

                {activeStation.connectors.length > 0 ? (
                  <div className="mt-3 space-y-1.5 bg-[#F0F9FF] border border-[#E0F2FE] rounded-lg p-3">
                    {activeStation.connectors.map((c, idx) => (
                      <div key={idx} className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-[#0F172A] inline-flex items-center gap-1">
                          <Zap className="w-3 h-3 text-[#0284C7]" aria-hidden="true" />
                          {c.rawType}
                        </span>
                        <span className="font-mono text-[#0369A1] tabular-nums">
                          {c.maxKw > 0 ? `${c.maxKw} kW` : 'Standard'}
                          {c.count > 0 ? ` · ${c.count} port${c.count > 1 ? 's' : ''}` : ''}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="mt-3 text-xs text-[#475569] bg-[#F0F9FF] border border-[#E0F2FE] rounded-lg p-2.5">
                    Port ratings not reported — verify connector compatibility before travel.
                  </p>
                )}

                <a
                  href={activeStation.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 w-full inline-flex items-center justify-center gap-2 h-10 text-xs font-bold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-lg transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Open in Google Maps</span>
                </a>
              </div>
            )}

            {/* Scrollable Station List */}
            <div className="flex-1 overflow-y-auto divide-y divide-[#E0F2FE]">
              {!isLoading && filteredStations.length === 0 ? (
                <div className="p-6 text-center">
                  <p className="text-sm font-semibold text-[#0F172A]">
                    No stations match these filters
                  </p>
                  <p className="mt-1 text-xs text-[#475569]">
                    {hasFilters
                      ? 'Clear your connector, power, or active-only filters to view all returned stations.'
                      : `Try switching to another Karnataka hub or refreshing ${selectedCity.label}.`}
                  </p>
                  {hasFilters && (
                    <button
                      type="button"
                      onClick={clearMapFilters}
                      className="mt-3 px-4 py-1.5 text-xs font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-lg cursor-pointer"
                    >
                      Clear Filters
                    </button>
                  )}
                </div>
              ) : (
                filteredStations.map((station) => {
                  const isSelected = station.id === selectedStationId;
                  return (
                    <button
                      key={station.id}
                      type="button"
                      onClick={() => setSelectedStationId(station.id)}
                      className={`w-full text-left p-4 transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#E0F2FE]/80'
                          : 'bg-white/70 hover:bg-white'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-bold text-[#0F172A] leading-snug line-clamp-1">
                          {station.name}
                        </h3>
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0 mt-1"
                          style={{ backgroundColor: PIN_STYLES[station.status].background }}
                          title={station.statusLabel}
                        />
                      </div>
                      <p className="mt-1 text-xs text-[#475569] line-clamp-1">
                        {station.address}
                      </p>
                      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                        <span className="font-medium text-[#0369A1]">
                          {station.connectors.length > 0
                            ? station.connectors.map((c) => c.rawType).slice(0, 2).join(' · ')
                            : station.statusLabel}
                        </span>
                        {station.maxPowerKw > 0 && (
                          <span className="font-mono font-semibold text-[#0F172A] tabular-nums">
                            {station.maxPowerKw} kW max
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            <div className="px-4 py-3 border-t border-[#BAE6FD] bg-white flex items-center justify-between">
              <span className="text-[11px] text-[#64748B]">Live data via Google Maps</span>
              <button
                type="button"
                onClick={onExploreEVs}
                className="text-xs font-semibold text-[#0284C7] hover:underline cursor-pointer"
              >
                Compare EV Range
              </button>
            </div>
          </aside>
        </div>
      </section>

      <AdSlot slotLabel="EVBuddy Charging Network — Sponsored Hub Banner Slot" className="mb-8" />
    </div>
  );
}
