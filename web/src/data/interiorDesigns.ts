export type DesignTier = 'Essential' | 'Mid-Range' | 'Premium';
export type SpaceType = 'Home' | 'Office';

export interface InteriorDesignCategory {
  id: number;
  slug: string;
  title: string;
  tier: DesignTier;
  spaceType: SpaceType;
  image: string;
  finish: string;
  scope: string;
  recommendedFor: string;
  shortDescription: string;
  description: string;
  features: string[];
}

export const INTERIOR_DESIGN_SECTION = {
  title: 'Interior Design',
  subtitle:
    'End-to-end interior design for homes and offices — concept to handover.',
} as const;

export const interiorDesignCategories: InteriorDesignCategory[] = [
  {
    "id": 1,
    "slug": "compact-2bhk-living-room-essential",
    "title": "Compact 2BHK Living Room",
    "tier": "Essential",
    "spaceType": "Home",
    "image": "/images/interior-design/compact-2bhk-living-room-essential.png",
    "finish": "Wood-grain & Matte White Laminate, Cream Paint",
    "scope": "TV unit, POP false ceiling, lighting & soft furnishings",
    "recommendedFor": "Everyday 2BHK/3BHK Indian apartments",
    "shortDescription": "Practical everyday living room with a laminate TV unit, warm POP cove ceiling, and uncluttered seating.",
    "description": "A clean, budget-friendly living room designed for everyday Indian apartment living. Features a compact wood-and-white laminate TV unit with open shelves, a simple rectangular POP false ceiling with warm cove light, and bright vitrified tile flooring.",
    "features": [
      "Compact laminate TV console",
      "Simple POP cove ceiling",
      "Sheer & blackout balcony drapes",
      "Easy-to-maintain tile flooring"
    ]
  },
  {
    "id": 2,
    "slug": "contemporary-indian-living-room-mid-range",
    "title": "Contemporary Indian Living Room",
    "tier": "Mid-Range",
    "spaceType": "Home",
    "image": "/images/interior-design/contemporary-indian-living-room-mid-range.png",
    "finish": "Fluted Oak Veneer, Matte Neutral Paint & Marble-Top",
    "scope": "Feature TV wall, jali partition, false ceiling & furniture styling",
    "recommendedFor": "Modern family flats & upgrades",
    "shortDescription": "Warm modern living area with a fluted wooden TV panel, geometric jali divider, and recessed ceiling lights.",
    "description": "Balances warm Indian textures with modern clean lines. Anchored by a backlit fluted oak TV panel with floating drawers, a custom wooden jali partition separating the dining zone, terracotta-accented seating, and recessed LED ceiling lighting.",
    "features": [
      "Backlit fluted wood TV wall",
      "Geometric jali room divider",
      "Floating drawer console",
      "Layered recessed & cove lighting"
    ]
  },
  {
    "id": 3,
    "slug": "luxury-indian-living-drawing-room-premium",
    "title": "Luxury Living & Drawing Room",
    "tier": "Premium",
    "spaceType": "Home",
    "image": "/images/interior-design/luxury-indian-living-drawing-room-premium.png",
    "finish": "Italian Marble, Walnut Veneer & Backlit Onyx",
    "scope": "Full turnkey drawing room — stone, millwork, lighting & bespoke furniture",
    "recommendedFor": "Villas, bungalows & penthouses",
    "shortDescription": "Statement drawing room featuring backlit onyx paneling, Italian marble floors, curved sofas, and brass chandelier.",
    "description": "End-to-end luxury crafted for spacious villas and premium residences. Pairs polished Italian cream marble flooring with a walnut-slat and backlit onyx statement wall, sculptural brass chandelier, brass-inlaid false ceiling, and curved velvet seating.",
    "features": [
      "Backlit onyx feature wall",
      "Polished Italian marble flooring",
      "Sculptural brass chandelier",
      "Custom walnut veneer niches"
    ]
  },
  {
    "id": 4,
    "slug": "practical-master-bedroom-essential",
    "title": "Practical Master Bedroom",
    "tier": "Essential",
    "spaceType": "Home",
    "image": "/images/interior-design/practical-master-bedroom-essential.png",
    "finish": "Warm Wood & Matte Cream Laminate",
    "scope": "Sliding wardrobe with loft, dressing unit, bed & POP ceiling",
    "recommendedFor": "Compact urban apartments",
    "shortDescription": "Everyday master bedroom with floor-to-ceiling sliding laminate wardrobe, overhead loft, and compact dressing nook.",
    "description": "Smart, durable bedroom design built for maximum storage in Indian apartments. Combines a floor-to-ceiling sliding laminate wardrobe with overhead lofts, a space-saving side dressing mirror with drawers, an upholstered headboard, and warm cove lighting.",
    "features": [
      "Sliding laminate wardrobe",
      "Overhead loft storage",
      "Compact dressing unit",
      "Simple POP cove ceiling"
    ]
  },
  {
    "id": 5,
    "slug": "luxury-master-bedroom-suite-premium",
    "title": "Luxury Master Suite",
    "tier": "Premium",
    "spaceType": "Home",
    "image": "/images/interior-design/luxury-master-bedroom-suite-premium.png",
    "finish": "Teak Veneer Fluting, Tinted Glass & Wooden Flooring",
    "scope": "Full suite woodwork, walk-in wardrobe, flooring & designer lighting",
    "recommendedFor": "Premium homes & master suites",
    "shortDescription": "Boutique hotel-inspired master suite with fluted teak wall paneling, lit glass wardrobe, and wooden flooring.",
    "description": "A serene, high-end sanctuary finished in full-height fluted teak veneer paneling with brass trim and hanging bedside pendants. Paired with an LED-lit tinted glass walk-in wardrobe, warm engineered wooden flooring, and custom layered linens.",
    "features": [
      "Full-wall fluted teak paneling",
      "Lit tinted-glass wardrobe",
      "Engineered wooden flooring",
      "Warm brass bedside pendants"
    ]
  },
  {
    "id": 6,
    "slug": "indian-dining-crockery-unit-mid-range",
    "title": "Dining Room & Crockery Unit",
    "tier": "Mid-Range",
    "spaceType": "Home",
    "image": "/images/interior-design/indian-dining-crockery-unit-mid-range.png",
    "finish": "Solid Teak, Matte Beige & Bronze Fluted Glass",
    "scope": "Built-in crockery unit, dining setup, pendants & wall styling",
    "recommendedFor": "2BHK/3BHK family dining zones",
    "shortDescription": "Warm family dining space with a 6-seater teak table and backlit fluted glass crockery cabinet.",
    "description": "Turns a standard dining corner into an inviting gathering space. Features a 6-seater solid teak dining table lit by twin ribbed glass pendants, paired with a custom built-in crockery unit combining bronze fluted glass display shutters and matte base drawers.",
    "features": [
      "Built-in fluted glass crockery unit",
      "6-seater solid teak table",
      "Warm internal cabinet LEDs",
      "Coordinated pendant lighting"
    ]
  },
  {
    "id": 7,
    "slug": "modern-indian-pooja-mandir-mid-range",
    "title": "Modern Pooja Room / Mandir Unit",
    "tier": "Mid-Range",
    "spaceType": "Home",
    "image": "/images/interior-design/modern-indian-pooja-mandir-mid-range.png",
    "finish": "Teak Veneer, CNC Jali & White Marble Platform",
    "scope": "Custom mandir fabrication, backlighting, marble ledge & storage drawers",
    "recommendedFor": "Indian apartments & independent homes",
    "shortDescription": "Serene CNC-cut wooden jali mandir with golden backlighting, marble base, brass bells, and storage drawers.",
    "description": "A dedicated sacred corner crafted seamlessly into a modern home. Built with intricate CNC-cut teak veneer jali panels illuminated by soft golden backlighting, a white marble platform for idols and diyas, hanging brass bells, and deep drawers for puja essentials.",
    "features": [
      "Backlit CNC wooden jali",
      "White marble idol platform",
      "Concealed puja storage drawers",
      "Hanging brass bells & warm glow"
    ]
  },
  {
    "id": 8,
    "slug": "compact-kids-study-bedroom-essential",
    "title": "Kids & Study Bedroom",
    "tier": "Essential",
    "spaceType": "Home",
    "image": "/images/interior-design/compact-kids-study-bedroom-essential.png",
    "finish": "Matte White & Light Oak Laminate",
    "scope": "Storage bed, study desk, wall bookshelves & wardrobe with loft",
    "recommendedFor": "Growing families & school-going kids",
    "shortDescription": "Smart kids' room combining under-bed drawers, a built-in study desk, bookshelves, and compact loft wardrobe.",
    "description": "Practical, bright bedroom tailored for rest and focused study. Combines a single bed with deep under-bed drawers, a built-in laminate study table with overhead bookshelves, and a two-door wardrobe extended to the ceiling for extra seasonal storage.",
    "features": [
      "Under-bed drawer storage",
      "Built-in study desk & shelves",
      "Floor-to-ceiling loft wardrobe",
      "Soft pastel accent wall"
    ]
  },
  {
    "id": 9,
    "slug": "indian-home-office-study-mid-range",
    "title": "Home Office & WFH Study",
    "tier": "Mid-Range",
    "spaceType": "Home",
    "image": "/images/interior-design/indian-home-office-study-mid-range.png",
    "finish": "Walnut Wood, Matte Greige & Fluted Paneling",
    "scope": "Floating desk, overhead storage, fluted wall panel & lighting",
    "recommendedFor": "Remote professionals & home studies",
    "shortDescription": "Focused WFH room featuring a floating walnut desk, fluted wood backdrop, and mix of closed and open storage.",
    "description": "Transforms a spare room or wide niche into a distraction-free Indian home office. Includes a custom wall-to-wall floating walnut desk, warm LED-lit fluted wood backing, ergonomic seating, and a balanced grid of closed file cabinets and open bookshelves.",
    "features": [
      "Wall-to-wall floating desk",
      "Backlit fluted wood panel",
      "Closed & open hybrid shelving",
      "Ergonomic daylight positioning"
    ]
  },
  {
    "id": 10,
    "slug": "compact-startup-office-essential",
    "title": "Small Startup & Compact Office",
    "tier": "Essential",
    "spaceType": "Office",
    "image": "/images/interior-design/compact-startup-office-essential.png",
    "finish": "White & Light Oak Laminate, Aluminum Glass Partition",
    "scope": "Modular workstations, glass manager cabin, LED lighting & flooring",
    "recommendedFor": "Startups, clinics & small offices (5–15 seats)",
    "shortDescription": "Functional small office with modular 6-seat workstations, acoustic dividers, and a frosted glass manager cabin.",
    "description": "A cost-effective turnkey commercial setup built for growing teams. Features modular white-and-oak desk clusters with fabric privacy screens, ergonomic mesh chairs, a frosted glass-partition manager cabin, bright linear LED fixtures, and indoor greenery.",
    "features": [
      "Modular linear workstations",
      "Glass-partition manager cabin",
      "Fabric desk privacy dividers",
      "Clean linear LED lighting"
    ]
  },
  {
    "id": 11,
    "slug": "corporate-office-conference-room-mid-range",
    "title": "Corporate Conference Room",
    "tier": "Mid-Range",
    "spaceType": "Office",
    "image": "/images/interior-design/corporate-office-conference-room-mid-range.png",
    "finish": "Warm Oak Veneer, Acoustic Slats & Frameless Glass",
    "scope": "Meeting table, acoustic paneling, glass partition & AV-ready ceiling",
    "recommendedFor": "Mid-size corporate offices & studios",
    "shortDescription": "Modern 10-seater conference room with acoustic wood slats, frameless glass walls, and integrated power boxes.",
    "description": "Engineered for clear communication and client presentations. Pairs a sleek oak veneer conference table with concealed cable boxes, an acoustic slatted wood display wall, frameless glass partitions with privacy banding, and uniform linear ceiling lighting.",
    "features": [
      "10-seater veneer meeting table",
      "Acoustic slatted AV wall",
      "Frameless glass partition",
      "Concealed power & data boxes"
    ]
  },
  {
    "id": 12,
    "slug": "luxury-executive-office-cabin-premium",
    "title": "Executive Director Cabin",
    "tier": "Premium",
    "spaceType": "Office",
    "image": "/images/interior-design/luxury-executive-office-cabin-premium.png",
    "finish": "Dark Walnut Veneer, Brass Inlay & Marble",
    "scope": "Full executive suite — paneling, bespoke desk, credenza & lounge seating",
    "recommendedFor": "CEOs, directors & flagship headquarters",
    "shortDescription": "Flagship executive cabin with dark walnut brass-inlaid paneling, marble-topped desk, and private lounge seating.",
    "description": "An authoritative, turnkey executive suite designed for leadership and VIP client meetings. Features floor-to-ceiling walnut veneer paneling with subtle brass inlays, a custom backlit marble credenza, a sculptural marble-and-walnut desk, and a cozy lounge corner.",
    "features": [
      "Brass-inlaid walnut paneling",
      "Sculptural marble executive desk",
      "Backlit display credenza",
      "Private visitor lounge area"
    ]
  }
];
