export type EVSegment = '2W' | '3W' | '4W';

export interface VehiclePhoto {
  /** Exact local public path (e.g. /images/tata-motors/nexon-ev-45/front.jpg) served from /public/images/. */
  url: string;
  /** Optional fallback studio image displayed automatically if the local public file is missing/404. */
  fallbackUrl?: string;
  /** Short angle label displayed beneath thumbnails. */
  angle: 'Front' | 'Side' | 'Rear' | 'Interior/Dashboard' | 'Charging';
  /** Exact accessible alt text: "[Brand] [Model] - [Angle]". */
  alt: string;
  /** Full descriptive caption shown below the active gallery image. */
  caption: string;
  /** Optional CSS object-position crop when reusing the same model's studio asset across angles. */
  focalPosition?: string;
  /** Optional gentle zoom factor for detail framing of the same model. */
  zoom?: number;
  /** Optional horizontal mirror for opposite-quarter studio perspective. */
  flipX?: boolean;
}

export interface VehicleSpecs {
  performance: {
    claimedRangeKm: number;
    rangeStandard: 'ARAI' | 'MIDC' | 'IDC' | 'ICAT' | 'WLTP';
    topSpeedKmh: number;
    motorPower: string;
    peakTorqueNm: string;
    acceleration: string;
  };
  battery: {
    capacityKwh: number;
    chemistry: string;
    standardChargingTime: string;
    fastChargingTime: string;
    batteryWarranty: string;
    vehicleWarranty: string;
  };
  dimensions: {
    utilityCapacityLabel: string;
    utilityCapacityValue: string;
    groundClearanceMm: number;
    kerbWeightKg: number;
    seatingCapacity: string;
  };
  features: {
    connectivity: string;
    brakes: string;
    safety: string;
    ridingModes: string;
  };
}

export interface Vehicle {
  id: string;
  slug: string;
  /** Exact manufacturer brand name (used in brand directory & fallback plates). */
  brand: string;
  /** Exact model name without redundant brand mismatch. */
  model: string;
  /** Convenience full display name ("Brand Model"). */
  name: string;
  variantHighlight: string;
  segment: EVSegment;
  bodyStyle: string;
  priceExShowroomINR: number;
  priceRangeLabel: string;
  claimedRangeKm: number;
  batteryKwh: number;
  isNewLaunch: boolean;
  isFeatured: boolean;
  launchDate: string; // ISO YYYY-MM-DD
  launchMonthLabel: string;
  shortSummary: string;
  /** Exactly 5 dedicated image slots: Front, Side, Rear, Interior/Dashboard, Charging. */
  images: [VehiclePhoto, VehiclePhoto, VehiclePhoto, VehiclePhoto, VehiclePhoto];
  specs: VehicleSpecs;
}

/**
 * ============================================================================
 * LOCAL /public/images/[brand-folder]/ CONFIGURATION
 * ============================================================================
 * Vite serves files placed in `/public/images/...` at root URL `/images/...`.
 * Every vehicle automatically maps its 5 gallery slots to:
 *   /images/<brand-folder>/<model-slug>/{front,side,rear,interior,charging}.jpg
 *
 * If your local file uses a different extension (e.g. .webp or .png) or filename,
 * adjust `LOCAL_IMAGE_EXTENSION` or add an entry to `EVBUDDY_LOCAL_PATH_OVERRIDES`.
 * If any local file is not yet uploaded in this workspace, the UI seamlessly falls
 * back to the matched bundled studio image or exact Brand + Model showcase plate.
 */
export const LOCAL_IMAGES_BASE_PATH = '/images';
export const LOCAL_IMAGE_EXTENSION: 'jpg' | 'webp' | 'png' = 'jpg';
export const USE_LOCAL_PUBLIC_IMAGES = true;
export const USE_CDN_OVERRIDES = true;

export const EVBUDDY_CDN_OVERRIDES: Partial<Record<string, [string, string, string, string, string]>> = {
  // Optional: Paste remote https://www.evbuddy.in/images/... URLs here to override local paths.
};

export const BRAND_FOLDER_SLUGS: Record<string, string> = {
  'Tata Motors': 'tata-motors',
  'Mahindra Electric': 'mahindra-electric',
  'MG Motor': 'mg-motor',
  Hyundai: 'hyundai',
  Kia: 'kia',
  BYD: 'byd',
  'Citroën': 'citroen',
  Volvo: 'volvo',
  BMW: 'bmw',
  'Mercedes-Benz': 'mercedes-benz',
  'Ather Energy': 'ather-energy',
  'Ola Electric': 'ola-electric',
  'TVS Motor': 'tvs-motor',
  'Mahindra Last Mile': 'mahindra-last-mile',
  'Piaggio Vehicles': 'piaggio-vehicles',
};

export const EVBUDDY_LOCAL_PATH_OVERRIDES: Partial<Record<string, [string, string, string, string, string]>> = {
  // Optional: Override exact filenames per vehicle ID if your files differ from front/side/rear/interior/charging.jpg
};

/**
 * Ordered list of all 4-Wheeler (4W) EV brands launched in India
 * for the Brand → Models directory.
 */
export const FOUR_WHEELER_BRANDS: {
  name: string;
  countryOrigin: string;
  tagline: string;
}[] = [
  { name: 'Tata Motors', countryOrigin: 'India', tagline: 'India’s highest-selling EV lineup' },
  { name: 'Mahindra Electric', countryOrigin: 'India', tagline: 'Born-electric INGLO & XUV range' },
  { name: 'MG Motor', countryOrigin: 'India / Global', tagline: 'Aero lounge crossovers & SUVs' },
  { name: 'Hyundai', countryOrigin: 'South Korea', tagline: 'Creta Electric & IONIQ flagship' },
  { name: 'Kia', countryOrigin: 'South Korea', tagline: 'Long-range 800V fastback EVs' },
  { name: 'BYD', countryOrigin: 'China / Global', tagline: 'Blade LFP battery sedans & SUVs' },
  { name: 'Citroën', countryOrigin: 'France', tagline: 'Accessible urban hatchbacks' },
  { name: 'Volvo', countryOrigin: 'Sweden', tagline: 'Scandinavian safety-first EVs' },
  { name: 'BMW', countryOrigin: 'Germany', tagline: 'Luxury performance electric SAVs' },
  { name: 'Mercedes-Benz', countryOrigin: 'Germany', tagline: 'EQ family electric luxury SUVs' },
];

// Brand-matched bundled studio assets (ONLY assigned to their matching vehicle/category).
const IMG_TATA_NEXON_CHARGING = '/src/assets/images/ev_charging_station_1798646698442.jpg';
const IMG_MAHINDRA_XUV400 = '/src/assets/images/tata_nexon_ev_front_1798647831229.jpg'; // Exact Mahindra twin-peaks emblem
const IMG_MAHINDRA_BE6 = '/src/assets/images/mahindra_be6_front_1798647831517.jpg';
const IMG_MG_WINDSOR = '/src/assets/images/mg_windsor_ev_front_1798647830736.jpg';
const IMG_HYUNDAI_CRETA_EV = '/src/assets/images/hyundai_creta_ev_front_1798647830413.jpg';
const IMG_HYUNDAI_IONIQ5 = '/src/assets/images/hero_ev_suv_1798646695309.jpg';
const IMG_KIA_EV6 = '/src/assets/images/kia_ev6_front_1798647833015.jpg';
const IMG_BYD_ATTO3 = '/src/assets/images/byd_atto3_ev_front_1798647830261.jpg';
const IMG_EV_INTERIOR_GENERIC = '/src/assets/images/ev_4w_interior_dash_1798646696462.jpg';
const IMG_2W_ATHER = '/src/assets/images/ev_2w_scooter_1798646695528.jpg';
const IMG_3W_TREO = '/src/assets/images/ev_3w_passenger_1798646696619.jpg';

function slugifyModel(model: string): string {
  return model
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function buildFiveSlots(
  id: string,
  brand: string,
  model: string,
  defaults: [
    Omit<VehiclePhoto, 'angle' | 'alt'>,
    Omit<VehiclePhoto, 'angle' | 'alt'>,
    Omit<VehiclePhoto, 'angle' | 'alt'>,
    Omit<VehiclePhoto, 'angle' | 'alt'>,
    Omit<VehiclePhoto, 'angle' | 'alt'>,
  ]
): [VehiclePhoto, VehiclePhoto, VehiclePhoto, VehiclePhoto, VehiclePhoto] {
  const angles: VehiclePhoto['angle'][] = ['Front', 'Side', 'Rear', 'Interior/Dashboard', 'Charging'];
  const fileNames = ['front', 'side', 'rear', 'interior', 'charging'] as const;

  const brandFolder = BRAND_FOLDER_SLUGS[brand] ?? slugifyModel(brand);
  const modelFolder = slugifyModel(model);

  const cdnOverrides = USE_CDN_OVERRIDES ? EVBUDDY_CDN_OVERRIDES[id] : undefined;
  const localOverrides = EVBUDDY_LOCAL_PATH_OVERRIDES[id];

  return defaults.map((slot, idx) => {
    const localPath =
      localOverrides?.[idx] ??
      `${LOCAL_IMAGES_BASE_PATH}/${brandFolder}/${modelFolder}/${fileNames[idx]}.${LOCAL_IMAGE_EXTENSION}`;
    const primaryUrl = cdnOverrides?.[idx] || (USE_LOCAL_PUBLIC_IMAGES ? localPath : slot.url);

    return {
      ...slot,
      url: primaryUrl,
      fallbackUrl: slot.url || undefined,
      angle: angles[idx],
      alt: `${brand} ${model} - ${angles[idx]}`,
    };
  }) as [VehiclePhoto, VehiclePhoto, VehiclePhoto, VehiclePhoto, VehiclePhoto];
}

function placeholderSlots(
  id: string,
  brand: string,
  model: string,
  frontNote: string,
  sideNote: string,
  rearNote: string,
  interiorNote: string,
  chargingNote: string
): [VehiclePhoto, VehiclePhoto, VehiclePhoto, VehiclePhoto, VehiclePhoto] {
  return buildFiveSlots(id, brand, model, [
    { url: '', caption: frontNote },
    { url: '', caption: sideNote },
    { url: '', caption: rearNote },
    { url: '', caption: interiorNote },
    { url: '', caption: chargingNote },
  ]);
}

export const VEHICLES: Vehicle[] = [
  // =========================================================================
  // 4-WHEELERS (4W) — All 10 Major Indian EV Brands
  // =========================================================================
  {
    id: 'tata-nexon-ev-45',
    slug: 'tata-nexon-ev-45',
    brand: 'Tata Motors',
    model: 'Nexon.ev 45',
    name: 'Tata Nexon.ev 45',
    variantHighlight: 'Empowered+ 45 kWh Long Range',
    segment: '4W',
    bodyStyle: 'Compact Electric SUV',
    priceExShowroomINR: 1399000,
    priceRangeLabel: '₹13.99L – ₹16.99L',
    claimedRangeKm: 489,
    batteryKwh: 45,
    isNewLaunch: true,
    isFeatured: true,
    launchDate: '2026-09-23',
    launchMonthLabel: 'Sep 2026',
    shortSummary: 'Updated 45 kWh prismatic-cell SUV with panoramic sunroof, V2L charging, and 60 kW DC fast charging.',
    images: buildFiveSlots('tata-nexon-ev-45', 'Tata Motors', 'Nexon.ev 45', [
      {
        url: IMG_TATA_NEXON_CHARGING,
        caption: 'Tata Nexon.ev 45 front three-quarter view at a highway DC fast-charging bay.',
        focalPosition: '48% 60%',
      },
      {
        url: IMG_TATA_NEXON_CHARGING,
        caption: 'Compact urban SUV proportions with 190 mm ground clearance and dual-tone roof.',
        focalPosition: '54% 62%',
        zoom: 1.45,
        flipX: true,
      },
      {
        url: IMG_TATA_NEXON_CHARGING,
        caption: 'Rear quarter charging stance highlighting wide tailgate and connected LED styling.',
        focalPosition: '60% 60%',
        zoom: 1.5,
      },
      {
        url: IMG_EV_INTERIOR_GENERIC,
        caption: 'Representative EV cabin layout — Nexon.ev features a 12.3-inch floating touchscreen and panoramic sunroof.',
        focalPosition: '50% 48%',
      },
      {
        url: IMG_TATA_NEXON_CHARGING,
        caption: 'CCS2 DC fast charging replenishes the 45 kWh LFP pack from 10–80% in 40 minutes.',
        focalPosition: '78% 58%',
        zoom: 1.42,
      },
    ]),
    specs: {
      performance: {
        claimedRangeKm: 489,
        rangeStandard: 'MIDC',
        topSpeedKmh: 150,
        motorPower: '106 kW / 142 bhp',
        peakTorqueNm: '215 Nm',
        acceleration: '8.9 s (0–100 km/h)',
      },
      battery: {
        capacityKwh: 45,
        chemistry: 'LFP (Prismatic Cells, IP67)',
        standardChargingTime: '6.5 hrs (7.2 kW AC)',
        fastChargingTime: '40 min (10–80%, 60 kW DC)',
        batteryWarranty: 'Lifetime HV (1st Owner) / 8 Yr / 1,60,000 km',
        vehicleWarranty: '3 Yr / 1,25,000 km',
      },
      dimensions: {
        utilityCapacityLabel: 'Boot Space',
        utilityCapacityValue: '350 Litres',
        groundClearanceMm: 190,
        kerbWeightKg: 1465,
        seatingCapacity: '5 Seats',
      },
      features: {
        connectivity: 'ZConnect Connected Car App, Arcade.ev, Wireless CarPlay & Android Auto',
        brakes: 'All-wheel Disc Brakes with Multi-mode Regen',
        safety: '6 Airbags, 360° Camera, ESP, ISOFIX, 5-Star Bharat NCAP',
        ridingModes: 'Eco, City, Sport',
      },
    },
  },
  {
    id: 'tata-punch-ev',
    slug: 'tata-punch-ev',
    brand: 'Tata Motors',
    model: 'Punch.ev',
    name: 'Tata Punch.ev',
    variantHighlight: 'Long Range 35 kWh Empowered+ S',
    segment: '4W',
    bodyStyle: 'Micro Electric SUV',
    priceExShowroomINR: 999000,
    priceRangeLabel: '₹9.99L – ₹14.29L',
    claimedRangeKm: 421,
    batteryKwh: 35,
    isNewLaunch: false,
    isFeatured: false,
    launchDate: '2026-04-18',
    launchMonthLabel: 'Apr 2026',
    shortSummary: 'Compact city-friendly electric SUV built on acti.ev architecture with a front-mounted charge port and frunk.',
    images: placeholderSlots(
      'tata-punch-ev',
      'Tata Motors',
      'Punch.ev',
      'Official Tata Punch.ev front view slot — ready for www.evbuddy.in CDN photo.',
      'Side profile showing 190 mm ground clearance and acti.ev compact footprint.',
      'Rear quarter view with 366 L boot space and LED tail cluster.',
      'Dual 10.25-inch Harman screens, touch HVAC bar, and ventilated seats.',
      'Nose-mounted CCS2 DC charging flap supporting 50 kW fast charging.'
    ),
    specs: {
      performance: {
        claimedRangeKm: 421,
        rangeStandard: 'MIDC',
        topSpeedKmh: 140,
        motorPower: '90 kW / 121 bhp',
        peakTorqueNm: '190 Nm',
        acceleration: '9.5 s (0–100 km/h)',
      },
      battery: {
        capacityKwh: 35,
        chemistry: 'LFP (acti.ev Architecture)',
        standardChargingTime: '5.0 hrs (7.2 kW AC)',
        fastChargingTime: '56 min (10–80%, 50 kW DC)',
        batteryWarranty: '8 Yr / 1,60,000 km',
        vehicleWarranty: '3 Yr / 1,25,000 km',
      },
      dimensions: {
        utilityCapacityLabel: 'Boot Space + Frunk',
        utilityCapacityValue: '366 L + 14 L Frunk',
        groundClearanceMm: 190,
        kerbWeightKg: 1360,
        seatingCapacity: '5 Seats',
      },
      features: {
        connectivity: 'ZConnect Telematics, Wireless Projection, Air Purifier',
        brakes: 'All-wheel Disc Brakes (LR), 4-level Paddle Regen',
        safety: '6 Airbags, 360° Camera, Blind Spot Monitor, 5-Star BNCAP',
        ridingModes: 'Eco, City, Sport',
      },
    },
  },
  {
    id: 'mahindra-be-6',
    slug: 'mahindra-be-6',
    brand: 'Mahindra Electric',
    model: 'BE 6',
    name: 'Mahindra BE 6',
    variantHighlight: 'Pack One / Pack Three 79 kWh',
    segment: '4W',
    bodyStyle: 'Electric SUV Coupe',
    priceExShowroomINR: 1890000,
    priceRangeLabel: '₹18.90L – ₹26.90L',
    claimedRangeKm: 682,
    batteryKwh: 79,
    isNewLaunch: true,
    isFeatured: true,
    launchDate: '2026-10-12',
    launchMonthLabel: 'Oct 2026',
    shortSummary: 'Born-electric INGLO platform SUV coupe with rear-wheel drive dynamics and up to 175 kW DC fast charging.',
    images: buildFiveSlots('mahindra-be-6', 'Mahindra Electric', 'BE 6', [
      {
        url: IMG_MAHINDRA_BE6,
        caption: 'Mahindra BE 6 angular born-electric SUV coupe with C-shaped LED DRLs and sculpted aero hood.',
        focalPosition: '50% 54%',
      },
      {
        url: IMG_MAHINDRA_BE6,
        caption: 'Sloping coupe roofline, flush door handles, and 19-inch turbine alloy wheels.',
        focalPosition: '48% 58%',
        zoom: 1.08,
        flipX: true,
      },
      {
        url: IMG_MAHINDRA_BE6,
        caption: 'Muscular rear haunches with wide stance designed for highway aerodynamics.',
        focalPosition: '22% 52%',
        zoom: 1.48,
      },
      {
        url: IMG_EV_INTERIOR_GENERIC,
        caption: 'Representative panoramic EV cockpit — BE 6 offers dual 12.3-inch screens and illuminated glass roof.',
        focalPosition: '50% 44%',
      },
      {
        url: IMG_MAHINDRA_BE6,
        caption: 'Supports up to 175 kW DC fast charging (20–80% in ~20 minutes on the 79 kWh pack).',
        focalPosition: '68% 56%',
        zoom: 1.38,
      },
    ]),
    specs: {
      performance: {
        claimedRangeKm: 682,
        rangeStandard: 'MIDC',
        topSpeedKmh: 200,
        motorPower: '210 kW / 282 bhp',
        peakTorqueNm: '380 Nm',
        acceleration: '6.7 s (0–100 km/h)',
      },
      battery: {
        capacityKwh: 79,
        chemistry: 'LFP Blade Cell (INGLO Pack)',
        standardChargingTime: '8.0 hrs (11 kW AC)',
        fastChargingTime: '20 min (20–80%, 175 kW DC)',
        batteryWarranty: 'Lifetime Battery Warranty (1st Private Owner)',
        vehicleWarranty: '3 Yr / Unlimited km',
      },
      dimensions: {
        utilityCapacityLabel: 'Boot Space + Frunk',
        utilityCapacityValue: '455 L + 45 L Frunk',
        groundClearanceMm: 207,
        kerbWeightKg: 1995,
        seatingCapacity: '5 Seats',
      },
      features: {
        connectivity: 'Me4U App, Dolby Atmos 16-Speaker Audio, Dual 12.3-inch Displays, OTA',
        brakes: 'All-wheel Ventilated Disc Brakes with Brake-by-Wire',
        safety: '7 Airbags, Level 2 ADAS, Auto Park, Driver Drowsiness Monitor',
        ridingModes: 'Range, Everyday, Race + Boost Mode',
      },
    },
  },
  {
    id: 'mahindra-xuv400',
    slug: 'mahindra-xuv400',
    brand: 'Mahindra Electric',
    model: 'XUV400 EL Pro',
    name: 'Mahindra XUV400 EL Pro',
    variantHighlight: '39.4 kWh Dual-Tone Fast Charge',
    segment: '4W',
    bodyStyle: 'Compact Electric SUV',
    priceExShowroomINR: 1549000,
    priceRangeLabel: '₹15.49L – ₹17.69L',
    claimedRangeKm: 456,
    batteryKwh: 39.4,
    isNewLaunch: false,
    isFeatured: false,
    launchDate: '2026-03-11',
    launchMonthLabel: 'Mar 2026',
    shortSummary: 'Roomy C-segment electric SUV with punchy 310 Nm torque, 378 L boot space, and upright Indian road presence.',
    images: buildFiveSlots('mahindra-xuv400', 'Mahindra Electric', 'XUV400 EL Pro', [
      {
        url: IMG_MAHINDRA_XUV400,
        caption: 'Mahindra XUV400 front three-quarter profile in pearl white with contrast black roof.',
        focalPosition: '50% 52%',
      },
      {
        url: IMG_MAHINDRA_XUV400,
        caption: 'Side silhouette highlighting wide rear door aperture and 200 mm ground clearance.',
        focalPosition: '52% 55%',
        zoom: 1.08,
        flipX: true,
      },
      {
        url: IMG_MAHINDRA_XUV400,
        caption: 'Balanced 4.2 m length delivering spacious second-row knee room and 378 L luggage bay.',
        focalPosition: '76% 52%',
        zoom: 1.45,
      },
      {
        url: IMG_EV_INTERIOR_GENERIC,
        caption: 'Representative EV cabin — XUV400 EL Pro pairs dual 10.25-inch displays with Adrenox.',
        focalPosition: '50% 50%',
      },
      {
        url: IMG_MAHINDRA_XUV400,
        caption: '50 kW DC fast charging charges the 39.4 kWh pack from 0–80% in 50 minutes.',
        focalPosition: '42% 58%',
        zoom: 1.4,
      },
    ]),
    specs: {
      performance: {
        claimedRangeKm: 456,
        rangeStandard: 'MIDC',
        topSpeedKmh: 150,
        motorPower: '110 kW / 147 bhp',
        peakTorqueNm: '310 Nm',
        acceleration: '8.3 s (0–100 km/h)',
      },
      battery: {
        capacityKwh: 39.4,
        chemistry: 'Lithium-Ion NMC (IP67)',
        standardChargingTime: '6.5 hrs (7.2 kW AC)',
        fastChargingTime: '50 min (0–80%, 50 kW DC)',
        batteryWarranty: '8 Yr / 1,60,000 km',
        vehicleWarranty: '3 Yr / Unlimited km',
      },
      dimensions: {
        utilityCapacityLabel: 'Boot Space',
        utilityCapacityValue: '378 Litres',
        groundClearanceMm: 200,
        kerbWeightKg: 1595,
        seatingCapacity: '5 Seats',
      },
      features: {
        connectivity: 'Adrenox Connected Tech, Dual 10.25-inch Screens, Wireless CarPlay',
        brakes: 'All-wheel Disc Brakes with Single-Pedal L-Mode',
        safety: '6 Airbags, Rear Camera, ESP, TPMS, All-round Discs',
        ridingModes: 'Fun, Fast, Fearless',
      },
    },
  },
  {
    id: 'mg-windsor-ev',
    slug: 'mg-windsor-ev',
    brand: 'MG Motor',
    model: 'Windsor EV',
    name: 'MG Windsor EV',
    variantHighlight: 'Excite / Exclusive / Essence 38 kWh',
    segment: '4W',
    bodyStyle: 'Electric Crossover Utility Vehicle',
    priceExShowroomINR: 1349800,
    priceRangeLabel: '₹13.50L – ₹15.50L',
    claimedRangeKm: 332,
    batteryKwh: 38,
    isNewLaunch: true,
    isFeatured: true,
    launchDate: '2026-07-15',
    launchMonthLabel: 'Jul 2026',
    shortSummary: 'Lounge-focused urban crossover with 135° reclining aero seats, 15.6-inch screen, and optional BaaS ownership.',
    images: buildFiveSlots('mg-windsor-ev', 'MG Motor', 'Windsor EV', [
      {
        url: IMG_MG_WINDSOR,
        caption: 'MG Windsor EV cab-forward monovolume crossover with full-width slim LED light bar.',
        focalPosition: '50% 54%',
      },
      {
        url: IMG_MG_WINDSOR,
        caption: 'Flush door handles, long wheelbase for rear lounge space, and panoramic glasshouse.',
        focalPosition: '48% 58%',
        zoom: 1.08,
        flipX: true,
      },
      {
        url: IMG_MG_WINDSOR,
        caption: 'Upright rear silhouette enabling a generous 604-litre cargo bay.',
        focalPosition: '76% 52%',
        zoom: 1.45,
      },
      {
        url: IMG_EV_INTERIOR_GENERIC,
        caption: 'Representative glass-roof EV cabin — Windsor EV adds a 15.6-inch central screen and 135° aero seats.',
        focalPosition: '50% 45%',
      },
      {
        url: IMG_MG_WINDSOR,
        caption: '45 kW DC fast charging restores 0–80% battery capacity in approximately 55 minutes.',
        focalPosition: '36% 58%',
        zoom: 1.38,
      },
    ]),
    specs: {
      performance: {
        claimedRangeKm: 332,
        rangeStandard: 'MIDC',
        topSpeedKmh: 140,
        motorPower: '100 kW / 134 bhp',
        peakTorqueNm: '200 Nm',
        acceleration: '9.6 s (0–100 km/h)',
      },
      battery: {
        capacityKwh: 38,
        chemistry: 'LFP Prismatic (IP67 Rated)',
        standardChargingTime: '6.5 hrs (7.4 kW AC)',
        fastChargingTime: '55 min (0–80%, 45 kW DC)',
        batteryWarranty: 'Lifetime Warranty (1st Owner) / 8 Yr / 1,60,000 km',
        vehicleWarranty: '3 Yr / Unlimited km',
      },
      dimensions: {
        utilityCapacityLabel: 'Boot Space',
        utilityCapacityValue: '604 Litres',
        groundClearanceMm: 186,
        kerbWeightKg: 1510,
        seatingCapacity: '5 Seats',
      },
      features: {
        connectivity: 'i-SMART 80+ Connected Features, Wireless CarPlay/Android Auto',
        brakes: 'All-wheel Disc Brakes with Electronic Parking Brake',
        safety: '6 Airbags, 360° Camera, Hill Hold, TPMS, All-LED Lighting',
        ridingModes: 'Eco+, Eco, Normal, Sport',
      },
    },
  },
  {
    id: 'mg-zs-ev',
    slug: 'mg-zs-ev',
    brand: 'MG Motor',
    model: 'ZS EV',
    name: 'MG ZS EV',
    variantHighlight: '50.3 kWh Executive / Essence',
    segment: '4W',
    bodyStyle: 'Compact Electric SUV',
    priceExShowroomINR: 1898000,
    priceRangeLabel: '₹18.98L – ₹25.44L',
    claimedRangeKm: 461,
    batteryKwh: 50.3,
    isNewLaunch: false,
    isFeatured: false,
    launchDate: '2026-01-20',
    launchMonthLabel: 'Jan 2026',
    shortSummary: 'Proven highway-capable electric SUV with 50.3 kWh battery, dual-pane panoramic sunroof, and Level 2 ADAS.',
    images: placeholderSlots(
      'mg-zs-ev',
      'MG Motor',
      'ZS EV',
      'Official MG ZS EV front photo slot — add www.evbuddy.in CDN URL.',
      'Side profile showing 448 L luggage capacity and alloy wheels.',
      'Rear view featuring LED tail signature and roof rails.',
      '10.1-inch i-SMART infotainment with dual-pane Sky Roof.',
      'Grille-integrated CCS2 port supporting 50 kW DC fast charging.'
    ),
    specs: {
      performance: {
        claimedRangeKm: 461,
        rangeStandard: 'ICAT',
        topSpeedKmh: 175,
        motorPower: '130 kW / 174 bhp',
        peakTorqueNm: '280 Nm',
        acceleration: '8.5 s (0–100 km/h)',
      },
      battery: {
        capacityKwh: 50.3,
        chemistry: 'Lithium-Ion IP69K (AS-Certified)',
        standardChargingTime: '8.5 hrs (7.4 kW AC)',
        fastChargingTime: '60 min (0–80%, 50 kW DC)',
        batteryWarranty: '8 Yr / 1,50,000 km',
        vehicleWarranty: '3 Yr / Unlimited km',
      },
      dimensions: {
        utilityCapacityLabel: 'Boot Space',
        utilityCapacityValue: '448 Litres',
        groundClearanceMm: 177,
        kerbWeightKg: 1620,
        seatingCapacity: '5 Seats',
      },
      features: {
        connectivity: 'i-SMART, Digital Key, PM 2.5 Air Filter, OTA Updates',
        brakes: 'All-wheel Disc Brakes with 3-stage Regen',
        safety: '6 Airbags, Level 2 ADAS, 360° Camera, Hill Descent Control',
        ridingModes: 'Eco, Normal, Sport',
      },
    },
  },
  {
    id: 'hyundai-creta-electric',
    slug: 'hyundai-creta-electric',
    brand: 'Hyundai',
    model: 'Creta Electric',
    name: 'Hyundai Creta Electric',
    variantHighlight: '51.4 kWh Long Range Excellence',
    segment: '4W',
    bodyStyle: 'Midsize Electric SUV',
    priceExShowroomINR: 1799000,
    priceRangeLabel: '₹17.99L – ₹23.50L',
    claimedRangeKm: 473,
    batteryKwh: 51.4,
    isNewLaunch: true,
    isFeatured: true,
    launchDate: '2026-10-28',
    launchMonthLabel: 'Oct 2026',
    shortSummary: 'India’s popular midsize SUV electrified with pixel aero styling, active air flaps, V2L capability, and 473 km range.',
    images: buildFiveSlots('hyundai-creta-electric', 'Hyundai', 'Creta Electric', [
      {
        url: IMG_HYUNDAI_CRETA_EV,
        caption: 'Hyundai Creta Electric in metallic sky-silver featuring closed pixel-pattern front bumper.',
        focalPosition: '50% 54%',
      },
      {
        url: IMG_HYUNDAI_CRETA_EV,
        caption: 'Upright SUV silhouette with aero 17-inch alloys and squared wheel-arch cladding.',
        focalPosition: '48% 55%',
        zoom: 1.08,
        flipX: true,
      },
      {
        url: IMG_HYUNDAI_CRETA_EV,
        caption: 'Boxy rear proportions offering 433 L boot volume plus a practical 22 L frunk.',
        focalPosition: '76% 50%',
        zoom: 1.48,
      },
      {
        url: IMG_EV_INTERIOR_GENERIC,
        caption: 'Representative minimalist EV dashboard — Creta Electric includes dual 10.25-inch screens.',
        focalPosition: '50% 48%',
      },
      {
        url: IMG_HYUNDAI_CRETA_EV,
        caption: 'Front-nose CCS2 charging bay supports 10–80% DC fast charging in 58 minutes.',
        focalPosition: '28% 54%',
        zoom: 1.5,
      },
    ]),
    specs: {
      performance: {
        claimedRangeKm: 473,
        rangeStandard: 'MIDC',
        topSpeedKmh: 160,
        motorPower: '126 kW / 169 bhp',
        peakTorqueNm: '255 Nm',
        acceleration: '7.9 s (0–100 km/h)',
      },
      battery: {
        capacityKwh: 51.4,
        chemistry: 'Lithium-Ion (Liquid Cooled)',
        standardChargingTime: '4 hr 50 min (11 kW AC)',
        fastChargingTime: '58 min (10–80%, DC Fast)',
        batteryWarranty: '8 Yr / 1,60,000 km',
        vehicleWarranty: '3 Yr / Unlimited km',
      },
      dimensions: {
        utilityCapacityLabel: 'Boot Space + Frunk',
        utilityCapacityValue: '433 L + 22 L Frunk',
        groundClearanceMm: 200,
        kerbWeightKg: 1580,
        seatingCapacity: '5 Seats',
      },
      features: {
        connectivity: 'Bluelink, Digital Key, In-car Payments, Vehicle-to-Load (V2L)',
        brakes: 'All-wheel Disc Brakes with i-Pedal Single-Pedal Driving',
        safety: '6 Airbags, Level 2 ADAS, 360° Camera, Blind View Monitor',
        ridingModes: 'Eco, Normal, Sport',
      },
    },
  },
  {
    id: 'hyundai-ioniq-5',
    slug: 'hyundai-ioniq-5',
    brand: 'Hyundai',
    model: 'IONIQ 5',
    name: 'Hyundai IONIQ 5',
    variantHighlight: '72.6 kWh RWD Long Range',
    segment: '4W',
    bodyStyle: 'Flagship Electric Crossover',
    priceExShowroomINR: 4605000,
    priceRangeLabel: '₹46.05 Lakh',
    claimedRangeKm: 631,
    batteryKwh: 72.6,
    isNewLaunch: false,
    isFeatured: false,
    launchDate: '2026-02-05',
    launchMonthLabel: 'Feb 2026',
    shortSummary: 'Award-winning E-GMP flagship featuring 800V ultra-fast charging, parametric pixel lighting, and flat lounge cabin.',
    images: buildFiveSlots('hyundai-ioniq-5', 'Hyundai', 'IONIQ 5', [
      {
        url: IMG_HYUNDAI_IONIQ5,
        caption: 'Hyundai IONIQ 5 architectural front three-quarter profile with parametric pixel LEDs.',
        focalPosition: '46% 58%',
      },
      {
        url: IMG_HYUNDAI_IONIQ5,
        caption: 'Long 3,000 mm wheelbase and razor-sharp diagonal crease line on E-GMP architecture.',
        focalPosition: '42% 60%',
        zoom: 1.38,
        flipX: true,
      },
      {
        url: IMG_HYUNDAI_IONIQ5,
        caption: 'Crisp fast-back hatch profile concealing a 527-litre rear luggage bay.',
        focalPosition: '32% 58%',
        zoom: 1.48,
      },
      {
        url: IMG_EV_INTERIOR_GENERIC,
        caption: 'Representative bright EV lounge interior with wide floating digital displays and glass roof.',
        focalPosition: '50% 45%',
      },
      {
        url: IMG_HYUNDAI_IONIQ5,
        caption: '800V electrical architecture enables 10–80% charging in 18 minutes at 350 kW DC hubs.',
        focalPosition: '54% 62%',
        zoom: 1.45,
      },
    ]),
    specs: {
      performance: {
        claimedRangeKm: 631,
        rangeStandard: 'MIDC',
        topSpeedKmh: 185,
        motorPower: '160 kW / 215 bhp',
        peakTorqueNm: '350 Nm',
        acceleration: '7.6 s (0–100 km/h)',
      },
      battery: {
        capacityKwh: 72.6,
        chemistry: 'Lithium-Ion 800V (E-GMP)',
        standardChargingTime: '6 hr 55 min (11 kW AC)',
        fastChargingTime: '18 min (10–80%, 350 kW DC)',
        batteryWarranty: '8 Yr / 1,60,000 km',
        vehicleWarranty: '3 Yr / Unlimited km',
      },
      dimensions: {
        utilityCapacityLabel: 'Boot Space + Frunk',
        utilityCapacityValue: '527 L + 57 L Frunk',
        groundClearanceMm: 163,
        kerbWeightKg: 1995,
        seatingCapacity: '5 Seats',
      },
      features: {
        connectivity: 'Bluelink, Bose 8-Speaker Audio, Dual 12.3-inch Displays, V2L (3.6 kW)',
        brakes: 'All-wheel Disc Brakes with Paddle Regen',
        safety: '6 Airbags, SmartSense Level 2 ADAS, Surround View Monitor',
        ridingModes: 'Eco, Normal, Sport',
      },
    },
  },
  {
    id: 'kia-ev6',
    slug: 'kia-ev6',
    brand: 'Kia',
    model: 'EV6',
    name: 'Kia EV6',
    variantHighlight: 'GT-Line 84 kWh AWD',
    segment: '4W',
    bodyStyle: 'Performance Electric Fastback',
    priceExShowroomINR: 6590000,
    priceRangeLabel: '₹60.95L – ₹65.95L',
    claimedRangeKm: 663,
    batteryKwh: 84,
    isNewLaunch: false,
    isFeatured: false,
    launchDate: '2026-06-21',
    launchMonthLabel: 'Jun 2026',
    shortSummary: 'Low-slung E-GMP electric grand tourer offering 800V ultra-rapid charging and thrilling dual-motor AWD acceleration.',
    images: buildFiveSlots('kia-ev6', 'Kia', 'EV6', [
      {
        url: IMG_KIA_EV6,
        caption: 'Kia EV6 GT-Line front three-quarter view featuring razor-sharp digital tiger-face LEDs.',
        focalPosition: '50% 54%',
      },
      {
        url: IMG_KIA_EV6,
        caption: 'Low aerodynamic fastback silhouette with flush door handles and machined 20-inch alloys.',
        focalPosition: '50% 58%',
        zoom: 1.06,
        flipX: true,
      },
      {
        url: IMG_KIA_EV6,
        caption: 'Sculpted rear haunches and rising side character line leading to the rear spoiler.',
        focalPosition: '76% 52%',
        zoom: 1.45,
      },
      {
        url: IMG_EV_INTERIOR_GENERIC,
        caption: 'Representative minimalist EV cabin — EV6 features curved panoramic dual 12.3-inch screens.',
        focalPosition: '48% 48%',
      },
      {
        url: IMG_KIA_EV6,
        caption: '800V charging delivers 10–80% top-up in 18 minutes via 350 kW DC fast chargers.',
        focalPosition: '28% 58%',
        zoom: 1.42,
      },
    ]),
    specs: {
      performance: {
        claimedRangeKm: 663,
        rangeStandard: 'MIDC',
        topSpeedKmh: 192,
        motorPower: '239 kW / 320 bhp',
        peakTorqueNm: '605 Nm',
        acceleration: '5.3 s (0–100 km/h)',
      },
      battery: {
        capacityKwh: 84,
        chemistry: 'Lithium-Ion 800V (E-GMP)',
        standardChargingTime: '7 hr 30 min (11 kW AC)',
        fastChargingTime: '18 min (10–80%, 350 kW DC)',
        batteryWarranty: '8 Yr / 1,60,000 km',
        vehicleWarranty: '3 Yr / Unlimited km',
      },
      dimensions: {
        utilityCapacityLabel: 'Boot Space + Frunk',
        utilityCapacityValue: '520 L + 20 L Frunk',
        groundClearanceMm: 178,
        kerbWeightKg: 2105,
        seatingCapacity: '5 Seats',
      },
      features: {
        connectivity: 'Kia Connect, Meridian 14-Speaker Audio, AR HUD, V2L',
        brakes: 'All-wheel Ventilated Disc Brakes with Multi-mode Regen',
        safety: '8 Airbags, Level 2 ADAS 2.0, Forward Collision Avoidance',
        ridingModes: 'Eco, Normal, Sport, Snow',
      },
    },
  },
  {
    id: 'byd-atto-3',
    slug: 'byd-atto-3',
    brand: 'BYD',
    model: 'Atto 3',
    name: 'BYD Atto 3',
    variantHighlight: 'Superior 60.48 kWh Blade',
    segment: '4W',
    bodyStyle: 'Electric Crossover SUV',
    priceExShowroomINR: 2499000,
    priceRangeLabel: '₹24.99L – ₹33.99L',
    claimedRangeKm: 521,
    batteryKwh: 60.48,
    isNewLaunch: false,
    isFeatured: true,
    launchDate: '2026-05-08',
    launchMonthLabel: 'May 2026',
    shortSummary: 'Ultra-safe Blade LFP battery crossover built on e-Platform 3.0 with rotating touchscreen and Level 2 ADAS.',
    images: buildFiveSlots('byd-atto-3', 'BYD', 'Atto 3', [
      {
        url: IMG_BYD_ATTO3,
        caption: 'BYD Atto 3 in surf blue-grey metallic featuring satin silver front wing bar.',
        focalPosition: '50% 54%',
      },
      {
        url: IMG_BYD_ATTO3,
        caption: 'Athletic crossover stance with textured silver D-pillar trim and 18-inch alloys.',
        focalPosition: '50% 55%',
        zoom: 1.08,
        flipX: true,
      },
      {
        url: IMG_BYD_ATTO3,
        caption: 'Rounded rear profile accommodating 440 L of expandable family boot space.',
        focalPosition: '76% 50%',
        zoom: 1.48,
      },
      {
        url: IMG_EV_INTERIOR_GENERIC,
        caption: 'Representative panoramic EV cabin — Atto 3 adds a 12.8-inch rotating infotainment display.',
        focalPosition: '50% 48%',
      },
      {
        url: IMG_BYD_ATTO3,
        caption: 'Blade LFP battery supports 80 kW DC fast charging (0–80% in 50 minutes) and V2L.',
        focalPosition: '28% 54%',
        zoom: 1.45,
      },
    ]),
    specs: {
      performance: {
        claimedRangeKm: 521,
        rangeStandard: 'ARAI',
        topSpeedKmh: 160,
        motorPower: '150 kW / 201 bhp',
        peakTorqueNm: '310 Nm',
        acceleration: '7.3 s (0–100 km/h)',
      },
      battery: {
        capacityKwh: 60.48,
        chemistry: 'BYD Blade LFP (e-Platform 3.0)',
        standardChargingTime: '9.5 hrs (7 kW AC)',
        fastChargingTime: '50 min (0–80%, 80 kW DC)',
        batteryWarranty: '8 Yr / 1,60,000 km',
        vehicleWarranty: '6 Yr / 1,50,000 km',
      },
      dimensions: {
        utilityCapacityLabel: 'Boot Space',
        utilityCapacityValue: '440 Litres',
        groundClearanceMm: 175,
        kerbWeightKg: 1750,
        seatingCapacity: '5 Seats',
      },
      features: {
        connectivity: '12.8-inch Rotating Touchscreen, NFC Card Key, V2L (3.3 kW)',
        brakes: 'All-wheel Disc Brakes (Ventilated Front)',
        safety: '7 Airbags, Level 2 ADAS, 360° Camera, 5-Star Euro NCAP',
        ridingModes: 'Eco, Normal, Sport',
      },
    },
  },
  {
    id: 'citroen-ec3',
    slug: 'citroen-ec3',
    brand: 'Citroën',
    model: 'ë-C3',
    name: 'Citroën ë-C3',
    variantHighlight: 'Shine 29.2 kWh Dual-Tone',
    segment: '4W',
    bodyStyle: 'Electric Urban Hatchback',
    priceExShowroomINR: 1276000,
    priceRangeLabel: '₹12.76L – ₹13.41L',
    claimedRangeKm: 320,
    batteryKwh: 29.2,
    isNewLaunch: false,
    isFeatured: false,
    launchDate: '2026-01-14',
    launchMonthLabel: 'Jan 2026',
    shortSummary: 'Plush French-tuned suspension hatchback engineered for potholed city commutes with a 29.2 kWh air-cooled LFP pack.',
    images: placeholderSlots(
      'citroen-ec3',
      'Citroën',
      'ë-C3',
      'Official Citroën ë-C3 front view slot — ready for www.evbuddy.in CDN URL.',
      'Tall hatchback stance with 170 mm ground clearance and dual-tone roof.',
      'Rear quarter highlighting 315 L boot capacity.',
      '10.2-inch floating touchscreen with wireless smartphone projection.',
      'Side-mounted CCS2 charging flap supporting 30 kW DC fast charging.'
    ),
    specs: {
      performance: {
        claimedRangeKm: 320,
        rangeStandard: 'MIDC',
        topSpeedKmh: 107,
        motorPower: '42 kW / 56 bhp',
        peakTorqueNm: '143 Nm',
        acceleration: '6.8 s (0–60 km/h)',
      },
      battery: {
        capacityKwh: 29.2,
        chemistry: 'LFP (Air-cooled, IP67)',
        standardChargingTime: '10.5 hrs (15A Home Socket)',
        fastChargingTime: '57 min (10–80%, DC Fast)',
        batteryWarranty: '7 Yr / 1,40,000 km',
        vehicleWarranty: '3 Yr / 1,25,000 km',
      },
      dimensions: {
        utilityCapacityLabel: 'Boot Space',
        utilityCapacityValue: '315 Litres',
        groundClearanceMm: 170,
        kerbWeightKg: 1316,
        seatingCapacity: '5 Seats',
      },
      features: {
        connectivity: 'MyCitroën Connect App (35 Features), Wireless CarPlay & Android Auto',
        brakes: 'Front Disc / Rear Drum with Regen',
        safety: '6 Airbags, ABS with EBD, Rear Sensors, ISOFIX',
        ridingModes: 'Eco, Standard',
      },
    },
  },
  {
    id: 'volvo-ec40',
    slug: 'volvo-ec40',
    brand: 'Volvo',
    model: 'EC40',
    name: 'Volvo EC40',
    variantHighlight: 'Twin Motor AWD Recharge',
    segment: '4W',
    bodyStyle: 'Luxury Electric SUV Coupe',
    priceExShowroomINR: 6295000,
    priceRangeLabel: '₹62.95 Lakh',
    claimedRangeKm: 530,
    batteryKwh: 78,
    isNewLaunch: false,
    isFeatured: false,
    launchDate: '2026-04-02',
    launchMonthLabel: 'Apr 2026',
    shortSummary: 'Scandinavian leather-free electric coupe SUV with 402 bhp dual-motor AWD, Pixel LED headlights, and Google built-in.',
    images: placeholderSlots(
      'volvo-ec40',
      'Volvo',
      'EC40',
      'Official Volvo EC40 front view slot — ready for www.evbuddy.in CDN URL.',
      'Sculpted crossover coupe side profile with contrasting black roof.',
      'Signature vertical LED tail lamps and split roof spoiler.',
      'Minimalist leather-free cabin with Google Maps built-in and Harman Kardon audio.',
      '150 kW DC fast charging replenishes 10–80% in approximately 28 minutes.'
    ),
    specs: {
      performance: {
        claimedRangeKm: 530,
        rangeStandard: 'WLTP',
        topSpeedKmh: 180,
        motorPower: '300 kW / 402 bhp',
        peakTorqueNm: '660 Nm',
        acceleration: '4.7 s (0–100 km/h)',
      },
      battery: {
        capacityKwh: 78,
        chemistry: 'Lithium-Ion NMC (400V)',
        standardChargingTime: '8.0 hrs (11 kW AC)',
        fastChargingTime: '28 min (10–80%, 150 kW DC)',
        batteryWarranty: '8 Yr / 1,60,000 km',
        vehicleWarranty: '3 Yr / Unlimited km',
      },
      dimensions: {
        utilityCapacityLabel: 'Boot Space + Frunk',
        utilityCapacityValue: '413 L + 31 L Frunk',
        groundClearanceMm: 171,
        kerbWeightKg: 2185,
        seatingCapacity: '5 Seats',
      },
      features: {
        connectivity: 'Google Built-In, Harman Kardon 13-Speaker Audio, Air Purifier',
        brakes: 'All-wheel Ventilated Disc Brakes with One-Pedal Drive',
        safety: '7 Airbags, Pilot Assist ADAS, 360° Camera, Blind Spot Info',
        ridingModes: 'Standard, One-Pedal Drive, Off-Road',
      },
    },
  },
  {
    id: 'bmw-ix1-lwb',
    slug: 'bmw-ix1-lwb',
    brand: 'BMW',
    model: 'iX1 LWB',
    name: 'BMW iX1 LWB',
    variantHighlight: 'eDrive20L M Sport 66.4 kWh',
    segment: '4W',
    bodyStyle: 'Luxury Electric SAV',
    priceExShowroomINR: 4900000,
    priceRangeLabel: '₹49.00 Lakh',
    claimedRangeKm: 531,
    batteryKwh: 66.4,
    isNewLaunch: true,
    isFeatured: false,
    launchDate: '2026-08-18',
    launchMonthLabel: 'Aug 2026',
    shortSummary: 'India-assembled long-wheelbase luxury electric SUV blending generous rear legroom with BMW Curved Display.',
    images: placeholderSlots(
      'bmw-ix1-lwb',
      'BMW',
      'iX1 LWB',
      'Official BMW iX1 LWB front view slot — ready for www.evbuddy.in CDN URL.',
      'Extended long-wheelbase profile offering segment-leading rear knee room.',
      'Crisp M Sport rear bumper and 3D LED tail lights.',
      'BMW Curved Display running OS 9 with Harman Kardon surround sound.',
      '130 kW DC fast charging adds 10–80% battery in 29 minutes.'
    ),
    specs: {
      performance: {
        claimedRangeKm: 531,
        rangeStandard: 'MIDC',
        topSpeedKmh: 175,
        motorPower: '150 kW / 201 bhp',
        peakTorqueNm: '250 Nm',
        acceleration: '8.6 s (0–100 km/h)',
      },
      battery: {
        capacityKwh: 66.4,
        chemistry: 'Lithium-Ion Gen 5 eDrive',
        standardChargingTime: '6.5 hrs (11 kW AC)',
        fastChargingTime: '29 min (10–80%, 130 kW DC)',
        batteryWarranty: '8 Yr / 1,60,000 km',
        vehicleWarranty: '2 Yr / Unlimited km (Ext. Optional)',
      },
      dimensions: {
        utilityCapacityLabel: 'Boot Space',
        utilityCapacityValue: '490 Litres',
        groundClearanceMm: 185,
        kerbWeightKg: 1945,
        seatingCapacity: '5 Seats',
      },
      features: {
        connectivity: 'MyBMW App, Digital Key Plus, Panoramic Sunroof, OS 9',
        brakes: 'All-wheel Disc Brakes with Adaptive Regen',
        safety: '8 Airbags, Driving Assistant Plus, Parking Assistant, 360° Camera',
        ridingModes: 'Personal, Sport, Efficient',
      },
    },
  },
  {
    id: 'mercedes-benz-eqb',
    slug: 'mercedes-benz-eqb',
    brand: 'Mercedes-Benz',
    model: 'EQB 350 4MATIC',
    name: 'Mercedes-Benz EQB 350 4MATIC',
    variantHighlight: 'AMG Line 70.5 kWh 5/7-Seater',
    segment: '4W',
    bodyStyle: 'Luxury Electric SUV',
    priceExShowroomINR: 7750000,
    priceRangeLabel: '₹70.90L – ₹77.50L',
    claimedRangeKm: 447,
    batteryKwh: 70.5,
    isNewLaunch: false,
    isFeatured: false,
    launchDate: '2026-03-08',
    launchMonthLabel: 'Mar 2026',
    shortSummary: 'Flexible luxury family EV with optional 7-seat packaging, dual-motor 4MATIC grip, and Burmester audio.',
    images: placeholderSlots(
      'mercedes-benz-eqb',
      'Mercedes-Benz',
      'EQB 350 4MATIC',
      'Official Mercedes-Benz EQB front view slot — ready for www.evbuddy.in CDN URL.',
      'Upright boxy luxury SUV profile maximizing third-row headroom.',
      'Full-width LED light strip across the rear tailgate.',
      'Dual 10.25-inch MBUX displays with Burmester sound and ambient lighting.',
      '100 kW DC fast charging achieves 10–80% in 32 minutes.'
    ),
    specs: {
      performance: {
        claimedRangeKm: 447,
        rangeStandard: 'WLTP',
        topSpeedKmh: 160,
        motorPower: '215 kW / 288 bhp',
        peakTorqueNm: '520 Nm',
        acceleration: '6.2 s (0–100 km/h)',
      },
      battery: {
        capacityKwh: 70.5,
        chemistry: 'Lithium-Ion High-Voltage Pack',
        standardChargingTime: '7 hr 15 min (11 kW AC)',
        fastChargingTime: '32 min (10–80%, 100 kW DC)',
        batteryWarranty: '8 Yr / 1,60,000 km',
        vehicleWarranty: '3 Yr / Unlimited km',
      },
      dimensions: {
        utilityCapacityLabel: 'Boot Space',
        utilityCapacityValue: '495 Litres (5-Seat Mode)',
        groundClearanceMm: 165,
        kerbWeightKg: 2175,
        seatingCapacity: '5 / 7 Seats',
      },
      features: {
        connectivity: 'Mercedes me Connect, MBUX Voice Assistant, Wireless CarPlay',
        brakes: 'All-wheel Ventilated Disc Brakes with Paddle Regen',
        safety: '7 Airbags, Active Brake Assist, Blind Spot Assist, 360° Camera',
        ridingModes: 'Eco, Comfort, Sport, Individual',
      },
    },
  },

  // =========================================================================
  // 2-WHEELERS (2W)
  // =========================================================================
  {
    id: 'ather-rizta-z',
    slug: 'ather-rizta-z',
    brand: 'Ather Energy',
    model: 'Rizta Z',
    name: 'Ather Rizta Z',
    variantHighlight: '3.7 kWh Family Edition',
    segment: '2W',
    bodyStyle: 'Electric Family Scooter',
    priceExShowroomINR: 109999,
    priceRangeLabel: '₹1.10L – ₹1.45L',
    claimedRangeKm: 159,
    batteryKwh: 3.7,
    isNewLaunch: true,
    isFeatured: true,
    launchDate: '2026-08-29',
    launchMonthLabel: 'Aug 2026',
    shortSummary: 'India’s spacious family electric scooter featuring 56 L combined storage capacity, SkidControl, and IP67 battery.',
    images: buildFiveSlots('ather-rizta-z', 'Ather Energy', 'Rizta Z', [
      {
        url: IMG_2W_ATHER,
        caption: 'Ather Rizta Z studio front three-quarter profile with wide floorboard and LED headlamp.',
        focalPosition: '50% 50%',
      },
      {
        url: IMG_2W_ATHER,
        caption: 'Long, generously padded family bench seat and balanced 12-inch wheels.',
        focalPosition: '52% 52%',
        zoom: 1.12,
        flipX: true,
      },
      {
        url: IMG_2W_ATHER,
        caption: '34 L underseat storage expandable to 56 L with the optional front frunk.',
        focalPosition: '68% 48%',
        zoom: 1.52,
      },
      {
        url: IMG_2W_ATHER,
        caption: '7-inch TFT DeepView display with Google Maps navigation and live ride metrics.',
        focalPosition: '46% 24%',
        zoom: 1.75,
      },
      {
        url: IMG_2W_ATHER,
        caption: 'Ather Grid fast-charge compatible (adds ~15 km range per 10 minutes).',
        focalPosition: '30% 70%',
        zoom: 1.6,
      },
    ]),
    specs: {
      performance: {
        claimedRangeKm: 159,
        rangeStandard: 'IDC',
        topSpeedKmh: 80,
        motorPower: '4.3 kW Peak / 5.7 bhp',
        peakTorqueNm: '22 Nm',
        acceleration: '4.7 s (0–40 km/h)',
      },
      battery: {
        capacityKwh: 3.7,
        chemistry: 'Lithium-Ion NMC (IP67 Sealed)',
        standardChargingTime: '4 hr 30 min (0–80%, Home)',
        fastChargingTime: '15 km / 10 min (Ather Grid DC)',
        batteryWarranty: '5 Yr / 60,000 km (Eight70 Optional)',
        vehicleWarranty: '3 Yr / 30,000 km',
      },
      dimensions: {
        utilityCapacityLabel: 'Boot Space',
        utilityCapacityValue: '34 Litres (+22 L Frunk Optional)',
        groundClearanceMm: 165,
        kerbWeightKg: 119,
        seatingCapacity: '2 Seats',
      },
      features: {
        connectivity: 'AtherStack Pro, Google Maps, Live Location, FallSafe, WhatsApp Alerts',
        brakes: 'Front Disc / Rear Drum with CBS & SkidControl',
        safety: 'SkidControl, AutoHold, Emergency Stop Signal, IP67 Pack',
        ridingModes: 'SmartEco, Zip',
      },
    },
  },
  {
    id: 'ola-s1-pro-gen3',
    slug: 'ola-s1-pro-gen3',
    brand: 'Ola Electric',
    model: 'S1 Pro',
    name: 'Ola S1 Pro',
    variantHighlight: '4 kWh Performance Edition',
    segment: '2W',
    bodyStyle: 'Performance Electric Scooter',
    priceExShowroomINR: 129999,
    priceRangeLabel: '₹1.30L – ₹1.40L',
    claimedRangeKm: 195,
    batteryKwh: 4.0,
    isNewLaunch: false,
    isFeatured: false,
    launchDate: '2026-06-10',
    launchMonthLabel: 'Jun 2026',
    shortSummary: 'High-acceleration commuter scooter delivering 195 km IDC range, cruise control, and Hyper ride mode.',
    images: placeholderSlots(
      'ola-s1-pro-gen3',
      'Ola Electric',
      'S1 Pro',
      'Official Ola S1 Pro front view slot — ready for www.evbuddy.in CDN URL.',
      'Minimalist side silhouette with twin-pod headlamp and flat deck.',
      'Rear grab rail and 34 L underseat storage bay.',
      'MoveOS touchscreen console supporting proximity unlock and cruise control.',
      'Hypercharger DC port delivers 50 km of range in 15 minutes.'
    ),
    specs: {
      performance: {
        claimedRangeKm: 195,
        rangeStandard: 'IDC',
        topSpeedKmh: 120,
        motorPower: '11 kW Peak / 14.7 bhp',
        peakTorqueNm: '58 Nm',
        acceleration: '2.6 s (0–40 km/h)',
      },
      battery: {
        capacityKwh: 4.0,
        chemistry: 'Lithium-Ion 2170 Cells (IP67)',
        standardChargingTime: '6 hr 30 min (750W Home)',
        fastChargingTime: '50 km / 15 min (Hypercharger)',
        batteryWarranty: '8 Yr / 80,000 km Standard',
        vehicleWarranty: '3 Yr / 40,000 km',
      },
      dimensions: {
        utilityCapacityLabel: 'Boot Space',
        utilityCapacityValue: '34 Litres',
        groundClearanceMm: 160,
        kerbWeightKg: 116,
        seatingCapacity: '2 Seats',
      },
      features: {
        connectivity: 'MoveOS 5, Keyless Proximity, Hill Hold, Cruise Control',
        brakes: 'Front & Rear Disc Brakes with Dual-channel Regen',
        safety: 'Tamper Alert, Geofencing, Side-Stand Cut-off, ABS',
        ridingModes: 'Eco, Normal, Sport, Hyper',
      },
    },
  },
  {
    id: 'tvs-iqube-st',
    slug: 'tvs-iqube-st',
    brand: 'TVS Motor',
    model: 'iQube ST',
    name: 'TVS iQube ST',
    variantHighlight: '5.1 kWh Long Range',
    segment: '2W',
    bodyStyle: 'Connected City Electric Scooter',
    priceExShowroomINR: 94999,
    priceRangeLabel: '₹94,999 – ₹1.85L',
    claimedRangeKm: 150,
    batteryKwh: 5.1,
    isNewLaunch: false,
    isFeatured: false,
    launchDate: '2026-03-22',
    launchMonthLabel: 'Mar 2026',
    shortSummary: 'Practical everyday electric scooter with quiet hub motor and strong service presence across India.',
    images: placeholderSlots(
      'tvs-iqube-st',
      'TVS Motor',
      'iQube ST',
      'Official TVS iQube ST front view slot — ready for www.evbuddy.in CDN URL.',
      'Familiar upright commuter proportions with 770 mm seat height.',
      '32 L underseat trunk with USB charging and LED illumination.',
      'Connected 7-inch TFT cluster with joystick control and Alexa integration.',
      'Portable 950W AC charger tops 0–80% in 4 hr 18 min.'
    ),
    specs: {
      performance: {
        claimedRangeKm: 150,
        rangeStandard: 'IDC',
        topSpeedKmh: 82,
        motorPower: '4.4 kW Peak / 5.9 bhp',
        peakTorqueNm: '33 Nm',
        acceleration: '4.2 s (0–40 km/h)',
      },
      battery: {
        capacityKwh: 5.1,
        chemistry: 'Lithium-Ion (IP67 Rated)',
        standardChargingTime: '4 hr 18 min (0–80%, 950W)',
        fastChargingTime: 'N/A (Home AC Fast Charger Included)',
        batteryWarranty: '3 Yr / 50,000 km',
        vehicleWarranty: '3 Yr / 50,000 km',
      },
      dimensions: {
        utilityCapacityLabel: 'Boot Space',
        utilityCapacityValue: '32 Litres',
        groundClearanceMm: 157,
        kerbWeightKg: 129,
        seatingCapacity: '2 Seats',
      },
      features: {
        connectivity: 'SmartXonnect App, Alexa Voice Assist, Tow & Crash Alert',
        brakes: '220 mm Front Disc / 130 mm Rear Drum with Regen',
        safety: 'IP67 Battery, Reverse Park Assist, Q-Park Mode, Hazard Light',
        ridingModes: 'Eco, Power',
      },
    },
  },

  // =========================================================================
  // 3-WHEELERS (3W)
  // =========================================================================
  {
    id: 'mahindra-treo-yaari',
    slug: 'mahindra-treo-yaari',
    brand: 'Mahindra Last Mile',
    model: 'Treo',
    name: 'Mahindra Treo',
    variantHighlight: 'SFT / HRT Passenger 3W',
    segment: '3W',
    bodyStyle: 'Passenger Electric Auto-Rickshaw',
    priceExShowroomINR: 319000,
    priceRangeLabel: '₹3.19L – ₹3.55L',
    claimedRangeKm: 150,
    batteryKwh: 7.37,
    isNewLaunch: true,
    isFeatured: true,
    launchDate: '2026-09-04',
    launchMonthLabel: 'Sep 2026',
    shortSummary: 'India’s leading lithium-ion electric passenger 3-wheeler with low ₹0.50/km running cost and direct-drive transmission.',
    images: buildFiveSlots('mahindra-treo-yaari', 'Mahindra Last Mile', 'Treo', [
      {
        url: IMG_3W_TREO,
        caption: 'Mahindra Treo electric passenger 3-wheeler featuring aerodynamic white and green bodywork.',
        focalPosition: '50% 52%',
      },
      {
        url: IMG_3W_TREO,
        caption: 'Long 2,073 mm wheelbase offering spacious driver cabin and comfortable rear bench.',
        focalPosition: '55% 56%',
        zoom: 1.15,
        flipX: true,
      },
      {
        url: IMG_3W_TREO,
        caption: 'Weather-resistant canopy and wide passenger ingress opening.',
        focalPosition: '68% 48%',
        zoom: 1.48,
      },
      {
        url: IMG_3W_TREO,
        caption: 'Curved panoramic windshield with digital console displaying SoC and range.',
        focalPosition: '38% 36%',
        zoom: 1.55,
      },
      {
        url: IMG_3W_TREO,
        caption: 'IP65 lithium-ion pack charges from any standard 16A Indian wall socket.',
        focalPosition: '76% 60%',
        zoom: 1.65,
      },
    ]),
    specs: {
      performance: {
        claimedRangeKm: 150,
        rangeStandard: 'ICAT',
        topSpeedKmh: 55,
        motorPower: '8 kW Peak / 10.7 bhp',
        peakTorqueNm: '42 Nm',
        acceleration: '2.3 s (0–25 km/h)',
      },
      battery: {
        capacityKwh: 7.37,
        chemistry: 'Lithium-Ion NMC (IP65 Protected)',
        standardChargingTime: '3 hr 50 min (16A Home Socket)',
        fastChargingTime: 'N/A (Standard AC Portable Charger)',
        batteryWarranty: '5 Yr / 1,20,000 km',
        vehicleWarranty: '3 Yr / 80,000 km',
      },
      dimensions: {
        utilityCapacityLabel: 'Payload / Gradeability',
        utilityCapacityValue: '350 kg · 12.7° Gradeability',
        groundClearanceMm: 142,
        kerbWeightKg: 377,
        seatingCapacity: 'Driver + 3 Passengers',
      },
      features: {
        connectivity: 'NEMO Mobility Platform Fleet Tracking & Geofencing (Optional)',
        brakes: 'Hydraulic Drum Brakes with Regenerative Assist',
        safety: 'IP67 Motor, Rust-free Dent-resistant Body, Side Crash Guard',
        ridingModes: 'Forward, Boost, Economy, Reverse',
      },
    },
  },
  {
    id: 'piaggio-ape-e-city-fx',
    slug: 'piaggio-ape-e-city-fx',
    brand: 'Piaggio Vehicles',
    model: 'Ape E-City FX Max',
    name: 'Piaggio Ape E-City FX Max',
    variantHighlight: 'Fixed Battery Passenger 3W',
    segment: '3W',
    bodyStyle: 'Passenger Electric Auto-Rickshaw',
    priceExShowroomINR: 325900,
    priceRangeLabel: '₹3.26L – ₹3.45L',
    claimedRangeKm: 145,
    batteryKwh: 8.0,
    isNewLaunch: false,
    isFeatured: false,
    launchDate: '2026-05-14',
    launchMonthLabel: 'May 2026',
    shortSummary: 'Sturdy fixed-battery electric auto-rickshaw with high 20.5° gradeability and strong earnings uptime.',
    images: placeholderSlots(
      'piaggio-ape-e-city-fx',
      'Piaggio Vehicles',
      'Ape E-City FX Max',
      'Official Piaggio Ape E-City FX Max front view slot — ready for www.evbuddy.in CDN URL.',
      'Low-step side entry deck for passenger comfort.',
      'Cushioned rear passenger bench with weather-sealed canopy.',
      'Backlit instrument cluster displaying SoC and diagnostics.',
      'Off-board portable AC charger completes charge in 3 hr 45 min.'
    ),
    specs: {
      performance: {
        claimedRangeKm: 145,
        rangeStandard: 'ICAT',
        topSpeedKmh: 50,
        motorPower: '7.4 kW Peak / 9.9 bhp',
        peakTorqueNm: '32 Nm',
        acceleration: '3.1 s (0–25 km/h)',
      },
      battery: {
        capacityKwh: 8.0,
        chemistry: 'LFP Lithium-Ion (IP67)',
        standardChargingTime: '3 hr 45 min (Home AC Charger)',
        fastChargingTime: 'N/A (Off-board Portable Charger)',
        batteryWarranty: '5 Yr / 1,50,000 km',
        vehicleWarranty: '3 Yr / 1,00,000 km',
      },
      dimensions: {
        utilityCapacityLabel: 'Gradeability / Chassis',
        utilityCapacityValue: '20.5° Gradeability · Steel Body',
        groundClearanceMm: 170,
        kerbWeightKg: 405,
        seatingCapacity: 'Driver + 3 Passengers',
      },
      features: {
        connectivity: 'i-Connect Fleet Telematics & Remote Diagnostics',
        brakes: 'Hydraulic Drum Brakes (CBS)',
        safety: 'Full Steel Chassis, Door-Lock Safety, Reverse Gear Switch',
        ridingModes: 'Eco, Boost, Reverse',
      },
    },
  },
  {
    id: 'mahindra-zor-grand-cargo',
    slug: 'mahindra-zor-grand-cargo',
    brand: 'Mahindra Last Mile',
    model: 'Zor Grand',
    name: 'Mahindra Zor Grand',
    variantHighlight: 'Range Plus Cargo 3W',
    segment: '3W',
    bodyStyle: 'Commercial Cargo 3-Wheeler',
    priceExShowroomINR: 360000,
    priceRangeLabel: '₹3.60L – ₹4.15L',
    claimedRangeKm: 153,
    batteryKwh: 10.24,
    isNewLaunch: false,
    isFeatured: false,
    launchDate: '2026-02-19',
    launchMonthLabel: 'Feb 2026',
    shortSummary: 'High-payload electric last-mile cargo 3-wheeler built for e-commerce logistics and FMCG urban distribution.',
    images: placeholderSlots(
      'mahindra-zor-grand-cargo',
      'Mahindra Last Mile',
      'Zor Grand',
      'Official Mahindra Zor Grand front view slot — ready for www.evbuddy.in CDN URL.',
      'Delivery van configuration offering 140 / 170 cu. ft. cargo box.',
      'Low load deck for rapid parcel turnarounds.',
      'Lockable driver cabin with digital battery health display.',
      'Off-board AC charger delivers full charge in 4 hr 30 min.'
    ),
    specs: {
      performance: {
        claimedRangeKm: 153,
        rangeStandard: 'ICAT',
        topSpeedKmh: 50,
        motorPower: '12 kW Peak / 16 bhp',
        peakTorqueNm: '50 Nm',
        acceleration: '2.9 s (0–25 km/h)',
      },
      battery: {
        capacityKwh: 10.24,
        chemistry: 'Lithium-Ion IP67 Pack',
        standardChargingTime: '4 hr 30 min (Off-board AC Charger)',
        fastChargingTime: 'N/A (Standard Commercial AC)',
        batteryWarranty: '5 Yr / 1,20,000 km',
        vehicleWarranty: '3 Yr / 80,000 km',
      },
      dimensions: {
        utilityCapacityLabel: 'Payload Capacity',
        utilityCapacityValue: '400 kg · 140/170 cu.ft Box',
        groundClearanceMm: 180,
        kerbWeightKg: 590,
        seatingCapacity: 'Driver Only (Cargo Cabin)',
      },
      features: {
        connectivity: 'NEMO Fleet Hub, Live Route Efficiency & Immobilizer',
        brakes: 'Hydraulic Drum Brakes with Regen',
        safety: 'Dual-stage Front Guard, Steel Body Frame, IP67 Drivetrain',
        ridingModes: 'Eco, Power, Reverse',
      },
    },
  },
];
