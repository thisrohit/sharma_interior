export type ModularKitchenGroup =
  | 'Layouts'
  | 'Finishes & Shutters'
  | 'Smart Storage & Hardware';

export interface ModularKitchenCategory {
  id: number;
  slug: string;
  title: string;
  group: ModularKitchenGroup;
  image: string;
  finish: string;
  hardware: string;
  recommendedFor: string;
  shortDescription: string;
  description: string;
  features: string[];
}

export const MODULAR_KITCHEN_SECTION = {
  title: 'Modular Kitchen',
  subtitle:
    'Custom modular kitchens with premium hardware, soft-close shutters and smart storage.',
} as const;

export const modularKitchenCategories: ModularKitchenCategory[] = [
  {
    "id": 1,
    "slug": "l-shaped-modular-kitchen",
    "title": "L-Shaped Modular Kitchen",
    "group": "Layouts",
    "image": "/images/modular-kitchen/l-shaped-modular-kitchen.png",
    "finish": "Matte Sage Green & Warm Beige with Fluted Glass",
    "hardware": "Soft-close hinges & slim brushed brass handles",
    "recommendedFor": "Small to medium homes",
    "shortDescription": "Versatile corner layout maximizing wall space with soft-close matte sage base units and fluted glass uppers.",
    "description": "A versatile corner layout ideal for small to medium homes that maximizes wall space while keeping the center open. Pairs soft-close matte sage base cabinets and fluted glass upper shutters with an efficient work triangle and veined quartz counters.",
    "features": [
      "Efficient corner work triangle",
      "Soft-close matte shutters",
      "Fluted glass upper cabinets",
      "Under-cabinet LED lighting"
    ]
  },
  {
    "id": 2,
    "slug": "u-shaped-modular-kitchen",
    "title": "U-Shaped Modular Kitchen",
    "group": "Layouts",
    "image": "/images/modular-kitchen/u-shaped-modular-kitchen.png",
    "finish": "Walnut Wood Grain & Soft Matte Off-White",
    "hardware": "Soft-close deep drawers & built-in tower fittings",
    "recommendedFor": "Medium to large kitchens",
    "shortDescription": "Three-wall layout offering generous prep counter space, deep storage, and a built-in appliance tower.",
    "description": "Built along three adjoining walls to deliver abundant countertop prep space and deep under-counter storage. Features rich walnut-grain soft-close lower units, matte off-white overhead cabinets, and a dedicated built-in appliance tower.",
    "features": [
      "Maximum counter space",
      "Dedicated appliance tower",
      "Walnut grain soft-close base units",
      "Granite countertop & backsplash"
    ]
  },
  {
    "id": 3,
    "slug": "parallel-modular-kitchen",
    "title": "Parallel (Galley) Modular Kitchen",
    "group": "Layouts",
    "image": "/images/modular-kitchen/parallel-modular-kitchen.png",
    "finish": "Matte Charcoal Grey & Warm Oak",
    "hardware": "Handleless soft-close channels & tall unit runners",
    "recommendedFor": "Compact & narrow apartments",
    "shortDescription": "Streamlined two-wall layout separating wet and dry zones with high cooking efficiency.",
    "description": "A streamlined two-wall layout engineered for narrow apartments and high cooking efficiency. Separates wet and dry zones across matte charcoal base drawers and warm oak upper cabinetry with seamless under-cabinet LED task lighting.",
    "features": [
      "Dedicated wet & dry zones",
      "Zero wasted corner space",
      "Matte charcoal & oak pairing",
      "Continuous LED task lighting"
    ]
  },
  {
    "id": 4,
    "slug": "island-modular-kitchen",
    "title": "Island Modular Kitchen",
    "group": "Layouts",
    "image": "/images/modular-kitchen/island-modular-kitchen.png",
    "finish": "Matte Navy Blue & Warm Walnut",
    "hardware": "Brushed brass pulls & soft-close heavy-duty drawers",
    "recommendedFor": "Open-concept & luxury homes",
    "shortDescription": "Open-concept centerpiece featuring a waterfall marble island, seating, and walnut pantry wall.",
    "description": "Designed for spacious, open-concept homes where cooking meets entertaining. Anchored by a waterfall marble island with integrated induction cooking and casual seating, framed by navy matte cabinetry with brushed brass hardware and a full-height walnut pantry wall.",
    "features": [
      "Waterfall marble island",
      "Casual bar seating",
      "Full-height walnut pantry wall",
      "Brushed brass hardware"
    ]
  },
  {
    "id": 5,
    "slug": "straight-single-wall-modular-kitchen",
    "title": "Straight (Single-Wall) Modular Kitchen",
    "group": "Layouts",
    "image": "/images/modular-kitchen/straight-single-wall-modular-kitchen.png",
    "finish": "High-Gloss Champagne Beige Acrylic",
    "hardware": "Handleless profile & lift-up bi-fold hinges",
    "recommendedFor": "Studio flats & compact spaces",
    "shortDescription": "Clean linear kitchen along a single wall with glossy handleless shutters and lift-up cabinets.",
    "description": "A compact, linear setup tailored for studio flats and open living zones. Combines high-gloss champagne beige handleless shutters, lift-up bi-fold wall cabinets, and integrated appliances along one clean wall to keep floor space completely uncluttered.",
    "features": [
      "Minimal floor footprint",
      "Lift-up bi-fold overhead shutters",
      "Handleless glossy acrylic",
      "Integrated hob & chimney"
    ]
  },
  {
    "id": 6,
    "slug": "g-shaped-peninsula-modular-kitchen",
    "title": "G-Shaped (Peninsula) Modular Kitchen",
    "group": "Layouts",
    "image": "/images/modular-kitchen/g-shaped-peninsula-modular-kitchen.png",
    "finish": "Warm Taupe Matte & Natural Light Oak",
    "hardware": "Soft-close deep pot drawers & slim brass pulls",
    "recommendedFor": "Family homes & open dining areas",
    "shortDescription": "U-shaped layout extended with a breakfast peninsula counter for serving and extra prep space.",
    "description": "Extends a classic U-shaped design with a fourth peninsula counter for quick breakfasts, serving, or extra prep room. Dual-tone warm taupe soft-close drawers and natural oak wall units keep the space bright and welcoming.",
    "features": [
      "Attached breakfast peninsula",
      "Dual-tone taupe & oak finish",
      "Deep soft-close pot drawers",
      "Bright pendant-lit dining zone"
    ]
  },
  {
    "id": 7,
    "slug": "handleless-high-gloss-acrylic-kitchen",
    "title": "Handleless High-Gloss Acrylic",
    "group": "Finishes & Shutters",
    "image": "/images/modular-kitchen/handleless-high-gloss-acrylic-kitchen.png",
    "finish": "Pearl White & Slate Grey High-Gloss Acrylic",
    "hardware": "Gola aluminum profile channels & soft-close hinges",
    "recommendedFor": "Ultra-modern contemporary homes",
    "shortDescription": "Mirror-gloss, moisture-resistant handleless shutters with sleek Gola profile channels.",
    "description": "An ultra-modern aesthetic using Gola-profile handleless channels for uninterrupted, mirror-gloss pearl white and slate grey surfaces. Moisture-resistant and easy to wipe clean, paired with a dark quartz backsplash and flush built-in ovens.",
    "features": [
      "Mirror-gloss acrylic finish",
      "Gola handleless profile",
      "Moisture & stain resistant",
      "Flush built-in appliance tower"
    ]
  },
  {
    "id": 8,
    "slug": "matte-pu-laminate-kitchen",
    "title": "Matte PU & Laminate Finish",
    "group": "Finishes & Shutters",
    "image": "/images/modular-kitchen/matte-pu-laminate-kitchen.png",
    "finish": "Deep Olive Green & Warm Cream Matte PU",
    "hardware": "Slim brushed gold edge pulls & soft-close drawers",
    "recommendedFor": "Low-maintenance modern homes",
    "shortDescription": "Smooth, fingerprint-resistant matte shutters in olive green and warm cream with gold edge pulls.",
    "description": "A smooth, low-sheen finish that resists visible fingerprints and delivers understated warmth. Combines deep olive lower cabinets with warm cream overhead storage, finished with slim brushed gold edge pulls and soft-close wide drawers.",
    "features": [
      "Fingerprint-resistant matte sheen",
      "Dual-tone olive & cream",
      "Brushed gold edge pulls",
      "Veined Calacatta quartz backsplash"
    ]
  },
  {
    "id": 9,
    "slug": "solid-wood-teak-veneer-kitchen",
    "title": "Solid Wood & Teak Veneer (Neo-Classic)",
    "group": "Finishes & Shutters",
    "image": "/images/modular-kitchen/solid-wood-teak-veneer-kitchen.png",
    "finish": "Shaker-Style Medium Teak Veneer",
    "hardware": "Antique brass knobs, cup pulls & concealed soft-close hinges",
    "recommendedFor": "Heritage & neo-classic interiors",
    "shortDescription": "Timeless Shaker-style teak veneer shutters upgraded internally with modern soft-close hardware.",
    "description": "Timeless craftsmanship blending Shaker-style teak veneer shutters, antique brass hardware, and lit glass-front display cabinets. Offers the warmth of traditional joinery upgraded internally with modern soft-close hinges and smooth runners.",
    "features": [
      "Classic Shaker joinery",
      "Natural teak wood veneer",
      "Antique brass cup pulls",
      "Concealed soft-close hardware"
    ]
  },
  {
    "id": 10,
    "slug": "tall-larder-pantry-pull-out",
    "title": "Tall Larder Pantry Pull-Out Unit",
    "group": "Smart Storage & Hardware",
    "image": "/images/modular-kitchen/tall-larder-pantry-pull-out.png",
    "finish": "Matte Taupe Exterior with Dark Grey/Chrome Baskets",
    "hardware": "Heavy-duty full-extension soft-close larder runners",
    "recommendedFor": "Spacious grocery & spice storage",
    "shortDescription": "Six-tier floor-to-ceiling pull-out pantry keeping jars, grains, and spices visible at a glance.",
    "description": "Floor-to-ceiling vertical storage that pulls completely out on heavy-duty soft-close runners so nothing gets lost in the back. Multi-tier chrome and dark grey wire baskets keep spices, lentils, grains, oils, and jars neatly visible at a glance.",
    "features": [
      "6-tier pull-out baskets",
      "Full-extension soft-close slides",
      "High load capacity",
      "Instant full visibility"
    ]
  },
  {
    "id": 11,
    "slug": "magic-corner-tandem-drawers",
    "title": "Magic Corner & Soft-Close Tandem Drawers",
    "group": "Smart Storage & Hardware",
    "image": "/images/modular-kitchen/magic-corner-tandem-drawers.png",
    "finish": "Warm Beige Cabinetry with Stainless Steel & Grey Metal",
    "hardware": "Swing-out magic corner carousel & tandem box runners",
    "recommendedFor": "L-shaped & U-shaped corner zones",
    "shortDescription": "Swing-out corner carousel for cookware paired with wide tandem drawers and wooden dividers.",
    "description": "Eliminates dead corner space with a swing-out stainless steel carousel built for heavy pots and pans. Paired directly beside wide metal-sided soft-close tandem drawers featuring fitted wooden organizers for cutlery, knives, and daily spices.",
    "features": [
      "Swing-out corner carousel",
      "Heavy-duty metal tandem boxes",
      "Wooden cutlery & spice inserts",
      "Silent damped closing"
    ]
  },
  {
    "id": 12,
    "slug": "fluted-glass-profile-shutters",
    "title": "Fluted Glass Profile Shutters",
    "group": "Smart Storage & Hardware",
    "image": "/images/modular-kitchen/fluted-glass-profile-shutters.png",
    "finish": "Matte Black Aluminum Frame & Bronze Fluted Glass",
    "hardware": "Soft-close profile hinges & warm internal LED strips",
    "recommendedFor": "Upper display & crockery cabinets",
    "shortDescription": "Slim black aluminum frames with ribbed bronze glass and warm internal LED lighting.",
    "description": "Overhead storage upgraded with slim matte black aluminum frames and bronze-tinted ribbed glass shutters. Warm internal LED strips softly diffuse light through the textured glass to showcase crockery and glassware while keeping visual clutter muted.",
    "features": [
      "Slim black aluminum profile",
      "Bronze-tinted ribbed glass",
      "Integrated warm LED lighting",
      "Soft-close concealed hinges"
    ]
  }
];
