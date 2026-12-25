export type RenovationTier = 'Essential' | 'Mid-Range' | 'Premium';
export type RenovationScope = 'Refresh' | 'Remodel' | 'Full Makeover';

export interface HomeRenovationCategory {
  id: number;
  slug: string;
  title: string;
  tier: RenovationTier;
  renovationScope: RenovationScope;
  roomType: string;
  image: string;
  recommendedFor: string;
  shortDescription: string;
  description: string;
  features: string[];
}

export const HOME_RENOVATION_SECTION = {
  title: 'Home Renovation',
  subtitle:
    'Structural and aesthetic renovation — refresh, remodel or full makeover.',
} as const;

export const homeRenovationCategories: HomeRenovationCategory[] = [
  {
    "id": 1,
    "slug": "living-room-paint-lighting-refresh-essential",
    "title": "Living Room Paint & Lighting Refresh",
    "tier": "Essential",
    "renovationScope": "Refresh",
    "roomType": "Living Room",
    "image": "/images/home-renovation/living-room-paint-lighting-refresh-essential.png",
    "recommendedFor": "Quick 2BHK/3BHK resale or seasonal updates",
    "shortDescription": "Bright living room refresh with fresh warm ivory paint, updated LED downlights, and polished tile floors.",
    "description": "A fast, high-impact aesthetic refresh without breaking walls. Rejuvenates an older Indian apartment hall with crisp warm ivory emulsion paint, slim recessed LED downlights, polished vitrified tile flooring, and refreshed window drapery.",
    "features": [
      "Fresh warm ivory emulsion paint",
      "Updated recessed LED & cove strip",
      "Polished existing tile flooring",
      "Minimal downtime turnkey refresh"
    ]
  },
  {
    "id": 2,
    "slug": "kitchen-old-to-modular-remodel-mid-range",
    "title": "Kitchen Remodel — Old to Modular",
    "tier": "Mid-Range",
    "renovationScope": "Remodel",
    "roomType": "Kitchen",
    "image": "/images/home-renovation/kitchen-old-to-modular-remodel-mid-range.png",
    "recommendedFor": "Older apartments upgrading from open masonry",
    "shortDescription": "Replaces dated counters and open shelves with dual-tone matte modular cabinets, quartz top, and chimney.",
    "description": "Upgrades a traditional slab-and-shelf kitchen into a clean modern workspace. Installs moisture-resistant olive and warm beige soft-close modular shutters, a white quartz countertop, subway tile backsplash, built-in hob, chimney, and task LED strips.",
    "features": [
      "Dual-tone soft-close modular units",
      "White quartz countertop upgrade",
      "Glossy subway tile backsplash",
      "Chimney, hob & RO integration"
    ]
  },
  {
    "id": 3,
    "slug": "modern-bathroom-dry-wet-remodel-mid-range",
    "title": "Bathroom Remodel (Dry/Wet Split)",
    "tier": "Mid-Range",
    "renovationScope": "Remodel",
    "roomType": "Bathroom",
    "image": "/images/home-renovation/modern-bathroom-dry-wet-remodel-mid-range.png",
    "recommendedFor": "Common & attached apartment bathrooms",
    "shortDescription": "Modernized bathroom featuring a toughened glass shower partition, floating wood vanity, and concealed WC.",
    "description": "Solves damp, cramped Indian bathrooms with smart waterproofing and spatial zoning. Introduces a clear toughened glass shower partition, floating wood-grain vanity with tabletop basin, round backlit mirror, large matte beige wall tiles, and wall-hung WC.",
    "features": [
      "Waterproofing & new plumbing lines",
      "Glass dry/wet shower partition",
      "Floating wood vanity & backlit mirror",
      "Wall-hung WC with concealed cistern"
    ]
  },
  {
    "id": 4,
    "slug": "wall-paneling-texture-refresh-essential",
    "title": "Wall Paneling & Texture Makeover",
    "tier": "Essential",
    "renovationScope": "Refresh",
    "roomType": "Living Room",
    "image": "/images/home-renovation/wall-paneling-texture-refresh-essential.png",
    "recommendedFor": "Feature walls in halls & bedrooms",
    "shortDescription": "Elevates a plain wall using textured greige limewash, wooden molding trim, brass sconces, and new switches.",
    "description": "Transforms a tired painted wall into an architectural focal point within days. Combines warm greige textured limewash finish framed by minimalist wooden molding strips, upgraded modular switchboards, and warm brass wall sconces.",
    "features": [
      "Textured limewash accent finish",
      "Minimalist wooden molding frames",
      "Warm brass accent sconces",
      "Updated modular switchboards"
    ]
  },
  {
    "id": 5,
    "slug": "marble-look-vitrified-flooring-remodel-mid-range",
    "title": "Large-Format Flooring Upgrade",
    "tier": "Mid-Range",
    "renovationScope": "Remodel",
    "roomType": "Whole Home",
    "image": "/images/home-renovation/marble-look-vitrified-flooring-remodel-mid-range.png",
    "recommendedFor": "Homes replacing mosaic or chipped tiles",
    "shortDescription": "Seamless large-format cream marble-look vitrified tiles with slim grout lines and freshly polished door frames.",
    "description": "Instantly brightens and unifies an older home by swapping dated flooring for large-format polished cream marble-look vitrified tiles. Delivered with razor-thin matching grout lines, clean skirting, and freshly re-polished teak door frames.",
    "features": [
      "Large-format vitrified marble tiles",
      "Seamless thin-grout installation",
      "Matching flush tile skirting",
      "Re-polished teak door frames"
    ]
  },
  {
    "id": 6,
    "slug": "open-concept-wall-removal-makeover-premium",
    "title": "Open-Concept Structural Makeover",
    "tier": "Premium",
    "renovationScope": "Full Makeover",
    "roomType": "Living & Dining",
    "image": "/images/home-renovation/open-concept-wall-removal-makeover-premium.png",
    "recommendedFor": "Spacious apartments & independent homes",
    "shortDescription": "Structural wall removal opening living and dining areas beneath a sleek beam and wooden slat divider.",
    "description": "Reimagines boxy floor plans into light-filled, expansive living areas. Removes an internal non-load-bearing partition with a reinforced structural beam, adds a partial vertical wooden slat screen for definition, and finishes floors in Italian marble.",
    "features": [
      "Structural wall removal & beam work",
      "Italian marble flooring",
      "Vertical wooden slat divider",
      "Unified cove-lit ceiling plane"
    ]
  },
  {
    "id": 7,
    "slug": "master-bedroom-full-makeover-mid-range",
    "title": "Master Bedroom Remodel",
    "tier": "Mid-Range",
    "renovationScope": "Remodel",
    "roomType": "Bedroom",
    "image": "/images/home-renovation/master-bedroom-full-makeover-mid-range.png",
    "recommendedFor": "Complete single-room home upgrades",
    "shortDescription": "Cohesive bedroom remodel featuring new oak laminate flooring, sliding wardrobe, cove ceiling, and fresh drapes.",
    "description": "Refreshes every surface of a dated bedroom for warm, hotel-like comfort. Installs snap-lock oak laminate flooring directly over old tiles, a space-saving matte beige sliding wardrobe, recessed cove false ceiling, and coordinated soft furnishings.",
    "features": [
      "Warm oak laminate flooring",
      "Matte beige sliding wardrobe",
      "Gypsum cove false ceiling",
      "Updated electrical & curtain tracks"
    ]
  },
  {
    "id": 8,
    "slug": "cozy-apartment-balcony-makeover-essential",
    "title": "Balcony Sit-Out Makeover",
    "tier": "Essential",
    "renovationScope": "Refresh",
    "roomType": "Balcony",
    "image": "/images/home-renovation/cozy-apartment-balcony-makeover-essential.png",
    "recommendedFor": "Apartment sit-out balconies",
    "shortDescription": "Cozy balcony refresh with wooden deck tiles, painted matte black grill, vertical planters, and warm sconce.",
    "description": "Turns a bare concrete apartment balcony into a peaceful morning-tea corner. Layers interlocking weatherproof wooden deck tiles, a refreshed matte-black safety grill, a lush vertical wall planter, cane seating, and warm outdoor lighting.",
    "features": [
      "Anti-skid wooden deck tiles",
      "Matte black grill repaint",
      "Vertical green wall planter",
      "Warm outdoor sconce lighting"
    ]
  },
  {
    "id": 9,
    "slug": "modern-staircase-structural-remodel-premium",
    "title": "Staircase Structural Remodel",
    "tier": "Premium",
    "renovationScope": "Full Makeover",
    "roomType": "Staircase & Hall",
    "image": "/images/home-renovation/modern-staircase-structural-remodel-premium.png",
    "recommendedFor": "Duplexes, villas & independent homes",
    "shortDescription": "Modernized staircase with solid teak treads, frameless toughened glass railing, and recessed step LEDs.",
    "description": "Upgrades an outdated concrete-and-steel staircase into an airy architectural centerpiece. Wraps clean structural steps in thick solid teak treads, adds frameless toughened glass balustrades with an oak handrail, and installs soft recessed step lights.",
    "features": [
      "Thick solid teak wooden treads",
      "Frameless toughened glass railing",
      "Recessed LED wall step lights",
      "Marble landing upgrade"
    ]
  },
  {
    "id": 10,
    "slug": "luxury-spa-bathroom-makeover-premium",
    "title": "Luxury Spa Bathroom Makeover",
    "tier": "Premium",
    "renovationScope": "Full Makeover",
    "roomType": "Master Bathroom",
    "image": "/images/home-renovation/luxury-spa-bathroom-makeover-premium.png",
    "recommendedFor": "Master suites in villas & luxury flats",
    "shortDescription": "Spa-grade marble bathroom renovation with brass-framed rain shower, double vanity, and backlit twin mirrors.",
    "description": "Rebuilds the master bath down to plumbing and waterproofing for five-star indulgence. Finished in floor-to-ceiling veined marble slabs, a brass-framed rain shower enclosure, floating stone-top double vanity, freestanding tub, and cove lighting.",
    "features": [
      "Full marble slab cladding",
      "Brass-framed rain shower enclosure",
      "Floating double sink vanity",
      "Freestanding tub & cove lights"
    ]
  },
  {
    "id": 11,
    "slug": "independent-home-facade-renovation-premium",
    "title": "Exterior Facade Renovation",
    "tier": "Premium",
    "renovationScope": "Full Makeover",
    "roomType": "Exterior Facade",
    "image": "/images/home-renovation/independent-home-facade-renovation-premium.png",
    "recommendedFor": "Independent Indian houses & bungalows",
    "shortDescription": "Modernized two-story facade featuring stacked stone cladding, teak privacy louvers, glass railings, and uplights.",
    "description": "Gives an older independent house striking curb appeal and weather protection. Combines crisp weatherproof textured exterior plaster, natural stacked stone cladding, vertical teak-finish aluminum louvers, frameless glass railings, and warm twilight uplighting.",
    "features": [
      "Weatherproof exterior restoration",
      "Stacked natural stone cladding",
      "Aluminum wood-finish louvers",
      "Architectural LED uplighting"
    ]
  },
  {
    "id": 12,
    "slug": "utility-dry-balcony-remodel-essential",
    "title": "Utility & Dry Balcony Remodel",
    "tier": "Essential",
    "renovationScope": "Refresh",
    "roomType": "Utility Balcony",
    "image": "/images/home-renovation/utility-dry-balcony-remodel-essential.png",
    "recommendedFor": "Apartment kitchen utility balconies",
    "shortDescription": "Organized dry balcony upgrade with anti-skid tiles, granite laundry counter, overhead cabinets, and drying rack.",
    "description": "Turns a cluttered wet utility area into a crisp, hard-working laundry space. Combines matte anti-skid floor tiles, a front-load washer bay beneath a black granite counter and sink, waterproof white overhead cabinets, and a ceiling drying rack.",
    "features": [
      "Anti-skid matte floor tiling",
      "Under-counter washing machine bay",
      "Waterproof overhead storage",
      "Ceiling-mounted drying rack"
    ]
  }
];
