export type PropertyStatus = 'funding' | 'available' | 'closed';

export type Property = {
  id: string;
  title: string;
  code: string;
  type: 'Residential' | 'Commercial' | 'Mixed Use' | 'Land';
  state: string;
  lga: string;
  location: string;
  pricePerSqm: number;
  areaSqm: number;
  availableSqm: number;
  targetNgn: number;
  raisedNgn: number;
  investors: number;
  yield: number;
  status: PropertyStatus;
  img: string;
  gallery: string[];
  developer: { name: string; rating: number; completed: number };
  completion: string;
  tag: string;
  desc: string;
};

export const PROPERTIES: Property[] = [
  {
    id: 'lkw-01',
    title: 'Lekki Waterfront Residences',
    code: 'LKW',
    type: 'Residential',
    state: 'Lagos',
    lga: 'Eti-Osa',
    location: 'Lekki Phase 1, Lagos',
    pricePerSqm: 1_450_000,
    areaSqm: 4200,
    availableSqm: 1180,
    targetNgn: 6_090_000_000,
    raisedNgn: 4_252_320_000,
    investors: 287,
    yield: 14.5,
    status: 'funding',
    img: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
    ],
    developer: { name: 'Aldgate Congress', rating: 4.8, completed: 12 },
    completion: 'Q3 2027',
    tag: 'Featured',
    desc: 'A 32-storey luxury waterfront tower with 184 serviced apartments, on-site marina berth, and rooftop infinity pool overlooking the Atlantic. CBN-licensed escrow, NIESV-valued.',
  },
  {
    id: 'ikt-02',
    title: 'Ikoyi Tower 88',
    code: 'IKT',
    type: 'Commercial',
    state: 'Lagos',
    lga: 'Ikoyi',
    location: 'Glover Road, Ikoyi, Lagos',
    pricePerSqm: 2_150_000,
    areaSqm: 8800,
    availableSqm: 240,
    targetNgn: 18_920_000_000,
    raisedNgn: 18_404_000_000,
    investors: 612,
    yield: 12.8,
    status: 'funding',
    img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80',
      'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
    ],
    developer: { name: 'Meridian Holdings', rating: 4.6, completed: 23 },
    completion: 'Operational',
    tag: 'Closing soon',
    desc: 'Grade-A commercial tower fully leased to multinational tenants. Stabilised rental income, 97% occupancy.',
  },
  {
    id: 'vic-03',
    title: 'Victoria Mews Boutique',
    code: 'VIC',
    type: 'Mixed Use',
    state: 'Lagos',
    lga: 'Victoria Island',
    location: 'Akin Adesola, Victoria Island',
    pricePerSqm: 1_780_000,
    areaSqm: 3100,
    availableSqm: 2480,
    targetNgn: 5_518_000_000,
    raisedNgn: 1_103_600_000,
    investors: 94,
    yield: 13.2,
    status: 'available',
    img: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=800&q=80',
    ],
    developer: { name: 'Aldgate Congress', rating: 4.8, completed: 12 },
    completion: 'Q1 2028',
    tag: 'New',
    desc: 'Mixed-use boutique block: ground-floor retail, six floors residential, exclusive members-club rooftop.',
  },
  {
    id: 'abj-04',
    title: 'Maitama Diplomatic Court',
    code: 'ABJ',
    type: 'Residential',
    state: 'FCT',
    lga: 'Maitama',
    location: 'Maitama, Abuja',
    pricePerSqm: 1_920_000,
    areaSqm: 2400,
    availableSqm: 1600,
    targetNgn: 4_608_000_000,
    raisedNgn: 1_536_000_000,
    investors: 142,
    yield: 11.8,
    status: 'funding',
    img: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80',
    ],
    developer: { name: 'Capital Realty', rating: 4.7, completed: 18 },
    completion: 'Q4 2026',
    tag: 'Diaspora favourite',
    desc: 'Gated diplomatic estate, 24 villas with private gardens, embassy-grade security.',
  },
  {
    id: 'ibd-05',
    title: 'Ibadan Industrial Park',
    code: 'IBD',
    type: 'Land',
    state: 'Oyo',
    lga: 'Ibadan North',
    location: 'Olomi-Akanran Corridor, Ibadan',
    pricePerSqm: 280_000,
    areaSqm: 14000,
    availableSqm: 11200,
    targetNgn: 3_920_000_000,
    raisedNgn: 784_000_000,
    investors: 68,
    yield: 17.4,
    status: 'available',
    img: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80',
    ],
    developer: { name: 'Greenfield Estates', rating: 4.4, completed: 9 },
    completion: 'Ready',
    tag: 'High yield',
    desc: 'Pre-zoned industrial land bordering the Lagos-Ibadan expressway. SEZ designation pending.',
  },
];

export const PORTFOLIO_SUMMARY = {
  invested: 46_680_000,
  current: 53_883_800,
  totalReturn: 7_203_800,
  returnPct: 15.4,
  active: 3,
  pending: 1_402_000,
  chart: [46.68, 47.12, 47.85, 48.91, 49.42, 50.13, 51.28, 52.4, 53.88],
  months: ['Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May'],
};

export const FX_RATES = { NGN_USD: 1490, NGN_GBP: 1890, USD_GBP: 1.265 };
