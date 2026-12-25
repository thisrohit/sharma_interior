export type FitoutTier = 'Essential' | 'Mid-Range' | 'Premium';
export type CommercialSector = 'Offices' | 'Retail' | 'Hospitality';

export interface CommercialFitoutCategory {
  id: number;
  slug: string;
  title: string;
  tier: FitoutTier;
  sector: CommercialSector;
  image: string;
  finish: string;
  recommendedFor: string;
  shortDescription: string;
  description: string;
  features: string[];
}

export const COMMERCIAL_FITOUT_SECTION = {
  title: 'Commercial Fit-out',
  subtitle:
    'Offices, retail and hospitality interiors designed for brand and function.',
} as const;

export const commercialFitoutCategories: CommercialFitoutCategory[] = [
  {
    "id": 1,
    "slug": "startup-open-office-floor-essential",
    "title": "Startup Open Office Floor",
    "tier": "Essential",
    "sector": "Offices",
    "finish": "White & Light Oak Laminate, Acoustic Fabric Dividers",
    "image": "/images/commercial-fitout/startup-open-office-floor-essential.png",
    "recommendedFor": "Startups, IT teams & co-working hubs",
    "shortDescription": "Functional open-plan office with modular workstations, acoustic dividers, glass meeting cabin, and linear LEDs.",
    "description": "A scalable, budget-smart commercial workspace designed for focus and collaboration. Combines neat modular white-and-oak desk clusters with grey fabric privacy screens, a glass-partition meeting cabin, suspended linear LEDs, and indoor greenery.",
    "features": [
      "Modular scalable workstations",
      "Acoustic desk privacy screens",
      "Glass-partition conference cabin",
      "Uniform linear LED lighting"
    ]
  },
  {
    "id": 2,
    "slug": "corporate-reception-brand-lobby-mid-range",
    "title": "Corporate Reception & Lobby",
    "tier": "Mid-Range",
    "sector": "Offices",
    "finish": "Fluted Oak, White Quartz & Backlit Travertine Stone",
    "image": "/images/commercial-fitout/corporate-reception-brand-lobby-mid-range.png",
    "recommendedFor": "Corporate headquarters & professional offices",
    "shortDescription": "Brand-forward reception lobby featuring a curved fluted oak counter, backlit stone wall, and lounge seating.",
    "description": "Creates an authoritative, welcoming first impression for clients and visitors. Anchored by a curved fluted oak and quartz reception desk set against a warm backlit stone branding wall, paired with neutral guest lounge seating and recessed ceiling strips.",
    "features": [
      "Curved fluted oak reception desk",
      "Backlit stone branding backdrop",
      "Guest waiting lounge zone",
      "Recessed linear ceiling lights"
    ]
  },
  {
    "id": 3,
    "slug": "executive-boardroom-suite-premium",
    "title": "Executive Boardroom Suite",
    "tier": "Premium",
    "sector": "Offices",
    "finish": "Dark Walnut Veneer, Veined Marble & Brass Inlay",
    "image": "/images/commercial-fitout/executive-boardroom-suite-premium.png",
    "recommendedFor": "Flagship HQs, boardrooms & law firms",
    "shortDescription": "Luxury 12-seater boardroom with walnut-marble table, brass-inlaid acoustic wall, and sculptural pendant light.",
    "description": "Engineered for high-stakes decision making and executive presentations. Pairs a bespoke dark walnut and veined marble boardroom table with cognac leather chairs, brass-inlaid acoustic wall paneling, frameless glass partitions, and integrated AV.",
    "features": [
      "12-seater walnut & marble table",
      "Acoustic brass-inlaid wall panels",
      "Concealed power & AV integration",
      "Sculptural brass pendant light"
    ]
  },
  {
    "id": 4,
    "slug": "boutique-apparel-ethnic-store-mid-range",
    "title": "Boutique Apparel & Ethnic Wear Store",
    "tier": "Mid-Range",
    "sector": "Retail",
    "finish": "Textured Beige Plaster, Brushed Brass & Terrazzo",
    "image": "/images/commercial-fitout/boutique-apparel-ethnic-store-mid-range.png",
    "recommendedFor": "Designer boutiques & ethnic fashion labels",
    "shortDescription": "Airy retail boutique with arched clothing alcoves, brass hanging rails, wood display island, and terrazzo floors.",
    "description": "Showcases apparel with calm architectural restraint so garments stand out. Soft plastered arches frame brushed brass hanging rails, anchored by a rounded wooden display island, cream terrazzo flooring, and focused ceiling track spotlights.",
    "features": [
      "Arched brass display alcoves",
      "Custom wooden center island",
      "Cream terrazzo retail flooring",
      "Focused LED track spotlights"
    ]
  },
  {
    "id": 5,
    "slug": "optical-wellness-clinic-retail-essential",
    "title": "Optical & Wellness Clinic Retail",
    "tier": "Essential",
    "sector": "Retail",
    "finish": "Matte White & Sage Laminate, Clear Glass",
    "image": "/images/commercial-fitout/optical-wellness-clinic-retail-essential.png",
    "recommendedFor": "Opticals, pharmacies, clinics & specialty shops",
    "shortDescription": "Bright, hygienic retail fit-out with lit sage-and-white display shelves, glass service counter, and testing nook.",
    "description": "Balances clinical cleanliness with approachable retail warmth. Combines crisp white and muted sage laminate shelving lined with LED strips, a glass-and-oak consultation counter, compact vision testing zone, and even glare-free ceiling lighting.",
    "features": [
      "LED-lit modular product shelving",
      "Glass-and-oak service counter",
      "Hygienic vitrified tile floor",
      "Integrated consultation bay"
    ]
  },
  {
    "id": 6,
    "slug": "luxury-jewellery-showroom-premium",
    "title": "Luxury Jewellery Showroom",
    "tier": "Premium",
    "sector": "Retail",
    "finish": "Italian Marble, Brushed Brass & Deep Velvet",
    "image": "/images/commercial-fitout/luxury-jewellery-showroom-premium.png",
    "recommendedFor": "Heritage jewellers & luxury retail flagships",
    "shortDescription": "High-security luxury showroom with velvet-lined brass counters, fluted marble niches, and chandelier glow.",
    "description": "Built to elevate fine jewellery shopping into a serene luxury ritual. Features velvet-lined glass display counters trimmed in brushed brass, fluted marble walls with lit arched niches, plush customer seating, and sparkle-tuned pin spotlights.",
    "features": [
      "Velvet-lined brass glass counters",
      "Fluted marble backlit arches",
      "High-CRI sparkle spotlights",
      "Statement chandelier ceiling"
    ]
  },
  {
    "id": 7,
    "slug": "neighborhood-cafe-bakery-essential",
    "title": "Neighborhood Cafe & Bakery",
    "tier": "Essential",
    "sector": "Hospitality",
    "finish": "Warm Oak Laminate, Terracotta Plaster & Cane",
    "image": "/images/commercial-fitout/neighborhood-cafe-bakery-essential.png",
    "recommendedFor": "Cafes, bakeries & tea lounges",
    "shortDescription": "Cozy cafe interior with an oak pastry counter, globe pendant lights, textured plaster walls, and cane seating.",
    "description": "A warm, inviting hospitality fit-out crafted on a smart budget. Centers around a clean oak laminate service counter with glass pastry showcase, globe pendant lighting, terracotta-beige textured plaster walls, and compact cane seating.",
    "features": [
      "Oak service & pastry counter",
      "Textured plaster accent walls",
      "Warm globe pendant lighting",
      "Durable cane & wood seating"
    ]
  },
  {
    "id": 8,
    "slug": "contemporary-fine-dining-restaurant-mid-range",
    "title": "Fine-Dining Restaurant Interior",
    "tier": "Mid-Range",
    "sector": "Hospitality",
    "finish": "Solid Teak, Olive Velvet & Fluted Wood Screens",
    "image": "/images/commercial-fitout/contemporary-fine-dining-restaurant-mid-range.png",
    "recommendedFor": "Casual-to-fine dining restaurants & bistros",
    "shortDescription": "Atmospheric dining space featuring olive velvet banquettes, fluted wood dividers, and backlit bar niche.",
    "description": "Optimizes guest capacity without sacrificing comfort or privacy. Combines plush olive velvet banquette seating, solid teak tables, tall vertical wood slat partitions, a warm backlit bar niche, and intimate brass pendant lighting.",
    "features": [
      "Upholstered banquette seating",
      "Fluted wood privacy dividers",
      "Backlit amber service bar",
      "Dimmable brass pendant lamps"
    ]
  },
  {
    "id": 9,
    "slug": "luxury-boutique-hotel-lobby-premium",
    "title": "Boutique Hotel Lobby & Lounge",
    "tier": "Premium",
    "sector": "Hospitality",
    "finish": "Italian Marble, Walnut, Brass & Backlit Jali",
    "image": "/images/commercial-fitout/luxury-boutique-hotel-lobby-premium.png",
    "recommendedFor": "Boutique hotels, resorts & luxury clubs",
    "shortDescription": "Double-height hotel lobby with a sculpted brass-walnut desk, towering backlit jali screen, and velvet lounge.",
    "description": "Delivers unmistakable Indian hospitality grandeur. Pairs a double-height coffered ceiling and contemporary brass chandelier with a towering backlit geometric jali screen, sculpted walnut-and-brass reception desk, and plush curved lounge clusters.",
    "features": [
      "Towering backlit wooden jali",
      "Sculpted brass-walnut reception",
      "Italian marble lobby flooring",
      "Grand double-height lounge"
    ]
  },
  {
    "id": 10,
    "slug": "salon-wellness-spa-studio-mid-range",
    "title": "Salon & Wellness Spa Studio",
    "tier": "Mid-Range",
    "sector": "Hospitality",
    "finish": "Fluted Matte Beige Panels, Oak & Terrazzo",
    "image": "/images/commercial-fitout/salon-wellness-spa-studio-mid-range.png",
    "recommendedFor": "Unisex salons, hair studios & skin spas",
    "shortDescription": "Calm studio fit-out featuring tall arched backlit mirrors, fluted matte beige walls, and tan hydraulic chairs.",
    "description": "Merges effortless workflow with Instagram-ready serenity. Aligns tall arched LED-backlit styling mirrors across matte beige fluted wall panels, paired with sleek oak ledges, plush tan leather hydraulic chairs, and soft curved cove lighting.",
    "features": [
      "Arched backlit LED styling mirrors",
      "Fluted matte beige wall paneling",
      "Curved cove ceiling lighting",
      "Integrated product display wall"
    ]
  },
  {
    "id": 11,
    "slug": "boutique-hotel-guest-suite-premium",
    "title": "Boutique Hotel Guest Suite",
    "tier": "Premium",
    "sector": "Hospitality",
    "finish": "Fluted Teak Veneer, Brass & Engineered Wood",
    "image": "/images/commercial-fitout/boutique-hotel-guest-suite-premium.png",
    "recommendedFor": "Boutique hotels, resorts & serviced apartments",
    "shortDescription": "Turnkey guest room with full-height fluted teak headboard, brass sconces, luggage bench, and minibar unit.",
    "description": "Built for durability and restful five-star aesthetics. Features a full-height backlit fluted teak headboard panel with warm brass reading sconces, floating nightstands, integrated luggage bench, compact minibar console, and engineered wood floors.",
    "features": [
      "Backlit fluted teak headboard",
      "Integrated luggage & minibar unit",
      "Brass bedside reading sconces",
      "Durable engineered wood flooring"
    ]
  },
  {
    "id": 12,
    "slug": "compact-qsr-juice-bar-essential",
    "title": "Compact QSR & Juice Bar",
    "tier": "Essential",
    "sector": "Hospitality",
    "finish": "Glossy Sage Subway Tile, Slatted Oak & Terrazzo",
    "image": "/images/commercial-fitout/compact-qsr-juice-bar-essential.png",
    "recommendedFor": "Quick-service outlets, juice bars & cloud cafes",
    "shortDescription": "Vibrant takeaway bar with sage subway tile walls, slatted oak counter, window stool bar, and bright task light.",
    "description": "Engineered for high footfall, quick cleaning, and instant brand charm. Combines a glossy sage-green subway tile backsplash with a durable slatted oak serving counter, stainless prep back-zone, window bar seating, and warm hanging pendants.",
    "features": [
      "Easy-clean subway tile wall",
      "Durable slatted oak counter",
      "Window high-stool dining strip",
      "Stainless steel prep integration"
    ]
  }
];
