export type NewsCategory = 'News' | 'Upcoming Launch';

export interface EVNewsArticle {
  id: string;
  category: NewsCategory;
  title: string;
  summary: string;
  date: string;
  readTime: string;
  image: string;
  imageAlt: string;
  sourceLabel: string;
  body: string[];
  keyHighlights: string[];
}

// Exactly 4 curated Indian EV industry news & upcoming launch entries.
// Replace entries here during weekly portal updates.
export const EV_NEWS: EVNewsArticle[] = [
  {
    id: 'highway-dc-corridors-2026',
    category: 'News',
    title: 'PM E-DRIVE expands highway fast-charging plazas across 18 national corridors',
    summary: 'Over 1,400 new dual-gun 120 kW and 240 kW DC fast chargers are scheduled along key expressways connecting Delhi, Mumbai, Bengaluru, and Hyderabad.',
    date: '18 Dec 2026',
    readTime: '3 min read',
    image: '/src/assets/images/ev_charging_station_1798646698442.jpg',
    imageAlt: 'Electric SUV plugged into a highway DC fast charger at an Indian expressway plaza',
    sourceLabel: 'EVBuddy Policy Desk',
    body: [
      'The Ministry of Heavy Industries has released updated deployment guidelines under the PM E-DRIVE framework, earmarking dedicated capital grants for high-powered DC fast-charging hubs spaced every 50 kilometres along major national highways.',
      'Initial commissioning focuses on the Delhi–Jaipur, Mumbai–Pune–Kolhapur, Bengaluru–Mysuru–Chennai, and Hyderabad–Vijayawada corridors. Every hub will integrate at least one 120 kW CCS2 dispenser alongside dedicated low-voltage bays for electric 2-wheelers and 3-wheelers.',
      'Unified UPI payment support and live availability feeds are mandatory for subsidized operators, removing the need for motorists to juggle half a dozen wallet apps during intercity trips.'
    ],
    keyHighlights: [
      'Target spacing of one fast-charging plaza every 50 km on priority expressways',
      'Mandatory UPI tap-and-pay compatibility without closed wallet lock-in',
      'Separate bays allocated for electric 2W, 3W commercial fleets, and 4W SUVs'
    ]
  },
  {
    id: 'maruti-e-vitara-launch-preview',
    category: 'Upcoming Launch',
    title: 'Maruti Suzuki e Vitara India debut: 49 kWh & 61 kWh battery details confirmed',
    summary: 'Maruti’s first ground-up electric SUV targets over 500 km MIDC range with an optional dual-motor configuration and localized Gujarat manufacturing.',
    date: '12 Dec 2026',
    readTime: '4 min read',
    image: '/src/assets/images/hero_ev_suv_1798646695309.jpg',
    imageAlt: 'Modern electric SUV photographed outside a contemporary pavilion at morning light',
    sourceLabel: 'EVBuddy Launch Watch',
    body: [
      'Built at Suzuki Motor Gujarat’s Hansalpur facility, the upcoming Maruti Suzuki e Vitara will enter India’s fiercely contested ₹17–24 lakh midsize electric SUV segment alongside the Hyundai Creta Electric, Mahindra BE 6, and Tata Curvv.ev.',
      'Two lithium-iron-phosphate (LFP) battery packs — 49 kWh and 61 kWh — have been confirmed. The larger 61 kWh pack is engineered to cross the 500 km claimed MIDC benchmark while supporting high-current DC fast charging.',
      'Suzuki is simultaneously upgrading Nexa service bays across 100+ Indian cities with dedicated high-voltage diagnostics and battery repair bays ahead of customer deliveries.'
    ],
    keyHighlights: [
      'Two LFP battery configurations: 49 kWh and 61 kWh packs',
      'Localized production in Gujarat supporting competitive ex-showroom pricing',
      'Nationwide Nexa EV service readiness across 100+ cities at launch'
    ]
  },
  {
    id: 'family-electric-scooter-wave-2027',
    category: 'Upcoming Launch',
    title: 'Next-gen family electric scooters line up for 2027 with sub-₹1 lakh starting trims',
    summary: 'Leading Indian 2-wheeler OEMs are preparing LFP-powered commuter scooters prioritizing flat floorboards, 30L+ boot space, and lower battery replacement costs.',
    date: '06 Dec 2026',
    readTime: '3 min read',
    image: '/src/assets/images/ev_2w_scooter_1798646695528.jpg',
    imageAlt: 'Matte sage green urban electric scooter photographed in a clean bright studio',
    sourceLabel: 'EVBuddy 2W Bureau',
    body: [
      'Following the commercial success of practical family EVs like the Ather Rizta and TVS iQube, manufacturers are shifting focus from top-speed headlines to everyday durability, luggage capacity, and thermal stability.',
      'Upcoming 2027 launches will introduce localized 2.5 kWh to 3.5 kWh battery packs tuned for real-world 95–130 km urban range, paired with wider pillion seats and IP67 water-wading protection tailored for Indian monsoons.',
      'Pricing analysts expect fierce competition around the ₹89,999 to ₹1.15 lakh ex-showroom bracket as domestic cell localization begins to reduce pack costs.'
    ],
    keyHighlights: [
      'Greater focus on LFP chemistry for higher thermal resilience in summer heat',
      'Practical family packaging: wider seats, flat floorboards, and 30L+ trunks',
      'Expected entry pricing band of ₹89,999 – ₹1,15,000 ex-showroom'
    ]
  },
  {
    id: 'india-3w-ev-adoption-record',
    category: 'News',
    title: 'Electric 3-wheelers cross 58% monthly market share across Indian urban clusters',
    summary: 'Lower financing costs and under-₹0.60/km electricity expenses are accelerating passenger e-auto and cargo fleet conversions well beyond metro hubs.',
    date: '29 Nov 2026',
    readTime: '3 min read',
    image: '/src/assets/images/ev_3w_passenger_1798646696619.jpg',
    imageAlt: 'Modern white and emerald green electric passenger 3-wheeler auto-rickshaw in studio',
    sourceLabel: 'EVBuddy Market Data',
    body: [
      'India’s three-wheeler segment continues to lead the country’s electrification curve. Fresh registration data indicates electric passenger autos and cargo loaders together surpassed 58% share of monthly new 3W registrations.',
      'Tier 2 and Tier 3 cities including Jaipur, Lucknow, Indore, Nagpur, and Coimbatore recorded the steepest year-on-year growth, driven by commercial fleet operators upgrading from aging CNG and diesel autos.',
      'Dedicated NBFC financing plans offering 5-year battery-aligned tenures have made daily EMIs directly offset by monthly fuel savings.'
    ],
    keyHighlights: [
      'Over 58% of newly registered 3-wheelers are now battery-electric',
      'Running cost averages ₹0.50–₹0.65 per km vs ₹2.40–₹3.10 for ICE/CNG',
      'Fastest expansion led by Tier 2 commercial logistics and passenger fleets'
    ]
  }
];
