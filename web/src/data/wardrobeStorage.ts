export type StorageTier = 'Essential' | 'Mid-Range' | 'Premium';
export type StorageCategory =
  | 'Wardrobes'
  | 'Walk-In Wardrobes'
  | 'Storage Accessories'
  | 'TV Units'
  | 'Study Units'
  | 'Space-Saving Storage';

export interface WardrobeStorageItem {
  id: number;
  slug: string;
  title: string;
  tier: StorageTier;
  category: StorageCategory;
  image: string;
  finish: string;
  hardware: string;
  recommendedFor: string;
  shortDescription: string;
  description: string;
  features: string[];
}

export const WARDROBE_STORAGE_SECTION = {
  title: 'Wardrobe & Storage',
  subtitle:
    'Walk-in wardrobes, TV units, study units and space-saving storage solutions.',
} as const;

export const wardrobeStorageCategories: WardrobeStorageItem[] = [
  {
    "id": 1,
    "slug": "sliding-laminate-wardrobe-loft-essential",
    "title": "Sliding Laminate Wardrobe with Loft",
    "tier": "Essential",
    "category": "Wardrobes",
    "finish": "Warm Oak & Matte Off-White Laminate",
    "hardware": "Smooth aluminum sliding tracks & concealed loft hinges",
    "image": "/images/wardrobe-storage/sliding-laminate-wardrobe-loft-essential.png",
    "recommendedFor": "Compact 2BHK/3BHK Indian bedrooms",
    "shortDescription": "Space-saving sliding wardrobe with full-height loft cabinets in dual-tone oak and matte off-white laminate.",
    "description": "An everyday Indian bedroom staple engineered to save door-swing clearance. Combines dual-tone oak and matte off-white laminate sliding shutters on smooth aluminum tracks with floor-to-ceiling loft cabinets for luggage and seasonal bedding.",
    "features": [
      "Zero door-swing footprint",
      "Floor-to-ceiling loft storage",
      "Durable dual-tone laminate",
      "Smooth sliding rail system"
    ]
  },
  {
    "id": 2,
    "slug": "hinged-matte-wardrobe-dresser-mid-range",
    "title": "Hinged Wardrobe & Integrated Dresser",
    "tier": "Mid-Range",
    "category": "Wardrobes",
    "finish": "Matte Warm Taupe Laminate & Wood Alcove",
    "hardware": "Soft-close hinges & slim brushed brass handles",
    "image": "/images/wardrobe-storage/hinged-matte-wardrobe-dresser-mid-range.png",
    "recommendedFor": "Master bedrooms & modern upgrades",
    "shortDescription": "Full-height hinged taupe wardrobe paired with a built-in backlit rounded dressing mirror and drawers.",
    "description": "Unifies clothing storage and daily grooming on one seamless wall. Features soft-close matte taupe hinged doors dressed with slim brushed brass handles alongside a wood-lined dressing niche with a backlit rounded mirror and floating drawers.",
    "features": [
      "Integrated backlit dresser alcove",
      "Slim brushed brass handles",
      "Full-height overhead lofts",
      "Soft-close hinged shutters"
    ]
  },
  {
    "id": 3,
    "slug": "fluted-glass-profile-wardrobe-mid-range",
    "title": "Fluted Glass Profile Wardrobe",
    "tier": "Mid-Range",
    "category": "Wardrobes",
    "finish": "Black Aluminum Frame & Bronze Fluted Glass",
    "hardware": "Profile soft-close hinges & vertical sensor LED strips",
    "image": "/images/wardrobe-storage/fluted-glass-profile-wardrobe-mid-range.png",
    "recommendedFor": "Contemporary master bedrooms",
    "shortDescription": "Slim matte black aluminum shutters with ribbed bronze glass and warm internal LED lighting.",
    "description": "Brings boutique appeal to modern bedrooms while keeping visual clutter softly obscured. Slim black aluminum frames hold bronze-tinted fluted glass panels softly illuminated from inside by warm vertical LED strip lights.",
    "features": [
      "Slim black aluminum profiles",
      "Bronze-tinted fluted glass",
      "Internal warm sensor LEDs",
      "Soft-close concealed hinges"
    ]
  },
  {
    "id": 4,
    "slug": "luxury-walk-in-wardrobe-closet-premium",
    "title": "Luxury Walk-In Wardrobe Closet",
    "tier": "Premium",
    "category": "Walk-In Wardrobes",
    "finish": "Dark Walnut Veneer, Smoked Glass & Velvet",
    "hardware": "Soft-close island drawers & vertical LED lighting",
    "image": "/images/wardrobe-storage/luxury-walk-in-wardrobe-closet-premium.png",
    "recommendedFor": "Villas, bungalows & spacious suites",
    "shortDescription": "Full walk-in dressing suite with smoked glass walnut cabinetry, saree/sherwani bays, and a jewelry island.",
    "description": "Turnkey dressing luxury crafted for ethnic and western wardrobes alike. Surrounds a central glass-top watch and jewelry island with floor-to-ceiling walnut veneer cabinetry, smoked glass doors, vertical LED lighting, and dedicated long-hang bays.",
    "features": [
      "Glass-top jewelry & watch island",
      "Dedicated saree & sherwani bays",
      "Smoked glass walnut shutters",
      "Integrated vertical LED strips"
    ]
  },
  {
    "id": 5,
    "slug": "mirror-sliding-wardrobe-essential",
    "title": "Mirror-Finish Sliding Wardrobe",
    "tier": "Essential",
    "category": "Wardrobes",
    "finish": "Full-Height Mirror & Matte Warm Grey Laminate",
    "hardware": "Anodized black sliding track & overhead lofts",
    "image": "/images/wardrobe-storage/mirror-sliding-wardrobe-essential.png",
    "recommendedFor": "Small bedrooms & guest rooms",
    "shortDescription": "Dual-purpose sliding wardrobe pairing a full-length mirror shutter with warm grey matte laminate.",
    "description": "Visually doubles smaller apartment bedrooms while removing the need for a separate dressing mirror. Combines one full-height clear mirror panel and one matte warm grey laminate door inside slim anodized black tracks, topped with loft storage.",
    "features": [
      "Built-in full-length mirror",
      "Makes compact rooms look larger",
      "Slim black aluminum frame",
      "Ceiling-high loft storage"
    ]
  },
  {
    "id": 6,
    "slug": "smart-wardrobe-interior-organizer-mid-range",
    "title": "Smart Wardrobe Interior Organizer",
    "tier": "Mid-Range",
    "category": "Storage Accessories",
    "finish": "Light Oak Laminate & Grey Velvet Liners",
    "hardware": "Pull-out trouser rack, velvet tray & soft-close slides",
    "image": "/images/wardrobe-storage/smart-wardrobe-interior-organizer-mid-range.png",
    "recommendedFor": "Upgraded master & couple wardrobes",
    "shortDescription": "Tailored inner fittings with velvet jewelry tray, pull-out trouser rack, kurta hanging, and saree shelves.",
    "description": "Precision internal organization designed around Indian clothing habits. Combines deep shelves for folded sarees and linens with vertical kurta/shirt rails, a velvet-lined watch and jewelry tray, and a smooth pull-out trouser rack under warm sensor LEDs.",
    "features": [
      "Velvet-lined watch & jewelry tray",
      "Smooth pull-out trouser rack",
      "Saree stack & kurta rail zones",
      "Vertical sensor LED strips"
    ]
  },
  {
    "id": 7,
    "slug": "compact-laminate-tv-unit-essential",
    "title": "Compact Laminate TV Unit",
    "tier": "Essential",
    "category": "TV Units",
    "finish": "Wood-Grain & Matte White Laminate",
    "hardware": "Concealed wiring channel & soft-close drawers",
    "image": "/images/wardrobe-storage/compact-laminate-tv-unit-essential.png",
    "recommendedFor": "2BHK/3BHK apartment living rooms",
    "shortDescription": "Clean floating laminate TV console with wood slat accent, concealed wiring, and closed media drawers.",
    "description": "Delivers tidy everyday entertainment storage without overwhelming a compact living room. Pairs a wall-mounted wood-and-white laminate console with an open router/set-top shelf, soft-close drawers, and a backlit vertical slat backing panel.",
    "features": [
      "Floating wall-mounted console",
      "Concealed cable management",
      "Open shelf for Wi-Fi/set-top box",
      "Vertical slat backdrop panel"
    ]
  },
  {
    "id": 8,
    "slug": "luxury-marble-fluted-wood-tv-wall-premium",
    "title": "Marble & Fluted Wood TV Feature Wall",
    "tier": "Premium",
    "category": "TV Units",
    "finish": "Bookmatched Italian Marble & Walnut Fluting",
    "hardware": "Floating stone-top drawers & recessed LED strips",
    "image": "/images/wardrobe-storage/luxury-marble-fluted-wood-tv-wall-premium.png",
    "recommendedFor": "Luxury living rooms & penthouses",
    "shortDescription": "Statement TV wall pairing backlit bookmatched Italian marble with fluted walnut panels and brass niches.",
    "description": "Transforms the main living wall into a refined focal point. Frames a dramatic bookmatched veined marble center slab with vertical walnut fluted panels, glowing recessed side niches with brass trim, and a sleek floating stone-top console.",
    "features": [
      "Bookmatched veined marble slab",
      "Fluted dark walnut framing",
      "Brass-trimmed LED display niches",
      "Floating fluted drawer console"
    ]
  },
  {
    "id": 9,
    "slug": "compact-wall-mounted-study-unit-essential",
    "title": "Compact Wall-Mounted Study Unit",
    "tier": "Essential",
    "category": "Study Units",
    "finish": "Matte White & Light Oak Laminate",
    "hardware": "Wall-hung desk brackets & soft-close drawer slides",
    "image": "/images/wardrobe-storage/compact-wall-mounted-study-unit-essential.png",
    "recommendedFor": "Kids' rooms & compact bedrooms",
    "shortDescription": "Space-saving floating study desk with two slim drawers, overhead cube shelves, and pinboard.",
    "description": "Fits effortlessly into a bedroom corner beside natural window light. Features a floating matte white and oak desk with two stationery drawers, a cork pinboard, and an overhead mix of open bookshelves and a closed dust-free cabinet.",
    "features": [
      "Floating leg-free desk footprint",
      "Mixed open & closed bookshelves",
      "Integrated cork pinboard space",
      "Dual stationery drawers"
    ]
  },
  {
    "id": 10,
    "slug": "designer-home-study-library-wall-mid-range",
    "title": "Home Study & Library Wall",
    "tier": "Mid-Range",
    "category": "Study Units",
    "finish": "Teak Veneer & Matte Warm Grey Laminate",
    "hardware": "Soft-close filing cabinets & warm shelf LEDs",
    "image": "/images/wardrobe-storage/designer-home-study-library-wall-mid-range.png",
    "recommendedFor": "Dedicated WFH studies & home libraries",
    "shortDescription": "Full-wall LED-lit teak bookcase with concealed lower filing storage and a wide sunlit desk counter.",
    "description": "Designed for deep focus, reading, and effortless document organization. Combines a wall-to-wall teak veneer bookcase lined with warm shelf LEDs, concealed matte grey lower filing cabinets, upper lofts, and a generous window-facing desk.",
    "features": [
      "Warm LED-lit library shelves",
      "Concealed lower filing cabinets",
      "Wide sunlit desk counter",
      "Floor-to-ceiling loft integration"
    ]
  },
  {
    "id": 11,
    "slug": "foyer-shoe-rack-bench-unit-essential",
    "title": "Foyer Shoe Rack & Bench Unit",
    "tier": "Essential",
    "category": "Space-Saving Storage",
    "finish": "Warm Oak & Matte Cream Laminate",
    "hardware": "Ventilated louvered drawers, hooks & backlit mirror",
    "image": "/images/wardrobe-storage/foyer-shoe-rack-bench-unit-essential.png",
    "recommendedFor": "Indian apartment entrance foyers",
    "shortDescription": "All-in-one entryway unit with cushioned seating bench, louvered shoe cabinet, hooks, and backlit mirror.",
    "description": "Keeps daily footwear, bags, and keys neatly tucked away right by the main door. Includes ventilated louvered shoe drawers below a cushioned seating bench, wall hooks for bags, a drop tray for keys, overhead lofts, and a round backlit mirror.",
    "features": [
      "Ventilated louvered shoe drawers",
      "Cushioned seating bench",
      "Backlit mirror & key niche",
      "Overhead foyer loft storage"
    ]
  },
  {
    "id": 12,
    "slug": "window-bay-seating-storage-mid-range",
    "title": "Window Bay Seating & Corner Storage",
    "tier": "Mid-Range",
    "category": "Space-Saving Storage",
    "finish": "Warm Wood-Grain & Matte Beige Laminate",
    "hardware": "Deep full-extension pull-out storage drawers",
    "image": "/images/wardrobe-storage/window-bay-seating-storage-mid-range.png",
    "recommendedFor": "Bedrooms with wide window ledges",
    "shortDescription": "Cozy sunlit window seating nook backed by deep pull-out drawers, side bookshelves, and a corner cabinet.",
    "description": "Converts an underused window wall into a relaxing reading nook and hidden storage powerhouse. Stacks cushioned seating over three deep pull-out drawers, flanked by vertical slim bookshelves and a floor-to-ceiling corner wardrobe column.",
    "features": [
      "3 deep under-seat drawers",
      "Flanking vertical bookshelves",
      "Corner floor-to-ceiling tower",
      "Multi-purpose reading nook"
    ]
  }
];
