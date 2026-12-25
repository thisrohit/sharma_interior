export type CeilingTier = 'Essential' | 'Mid-Range' | 'Premium';

export interface FalseCeilingLightingCategory {
  id: number;
  slug: string;
  title: string;
  tier: CeilingTier;
  roomType: string;
  ceilingType: string;
  lightingType: string;
  image: string;
  recommendedFor: string;
  shortDescription: string;
  description: string;
  features: string[];
}

export const FALSE_CEILING_LIGHTING_SECTION = {
  title: 'False Ceiling & Lighting',
  subtitle:
    'Designer false ceilings, cove lighting, LED layouts and ambient mood lighting.',
} as const;

export const falseCeilingLightingCategories: FalseCeilingLightingCategory[] = [
  {
    "id": 1,
    "slug": "pop-peripheral-cove-ceiling-essential",
    "title": "Simple POP Peripheral Cove Ceiling",
    "tier": "Essential",
    "roomType": "Living Room",
    "ceilingType": "POP Peripheral Drop",
    "lightingType": "Warm Cove LED & Downlights",
    "image": "/images/false-ceiling-lighting/pop-peripheral-cove-ceiling-essential.png",
    "recommendedFor": "2BHK/3BHK Indian apartments",
    "shortDescription": "Clean rectangular POP perimeter ceiling with warm hidden cove LED strip, recessed downlights, and center fan.",
    "description": "A timeless, budget-friendly POP false ceiling tailored for everyday Indian homes. Creates soft ambient glow with a concealed warm-white perimeter cove strip paired with evenly spaced recessed LED downlights and a central ceiling fan cutout.",
    "features": [
      "Rectangular POP perimeter drop",
      "Hidden warm LED cove strip",
      "Flush round LED downlights",
      "Clean ceiling fan integration"
    ]
  },
  {
    "id": 2,
    "slug": "layered-gypsum-floating-ceiling-mid-range",
    "title": "Layered Gypsum Floating Ceiling",
    "tier": "Mid-Range",
    "roomType": "Living Room",
    "ceilingType": "Double-Step Gypsum Tray",
    "lightingType": "Dual-Layer Cove & Recessed Spots",
    "image": "/images/false-ceiling-lighting/layered-gypsum-floating-ceiling-mid-range.png",
    "recommendedFor": "Modern family halls & apartments",
    "shortDescription": "Two-step floating gypsum tray ceiling with glowing indirect cove bands and balanced perimeter spotlights.",
    "description": "Adds architectural depth without lowering the room feel. Features a crisp double-step gypsum tray accented with continuous warm cove lighting between layers, evenly spaced perimeter downlights, and subtle wooden trim detailing.",
    "features": [
      "Double-step floating tray",
      "Continuous indirect cove LEDs",
      "Balanced perimeter spotlights",
      "Subtle wood accent strip"
    ]
  },
  {
    "id": 3,
    "slug": "wooden-slat-baffle-track-ceiling-mid-range",
    "title": "Wooden Slat & Track Light Ceiling",
    "tier": "Mid-Range",
    "roomType": "Living Room",
    "ceilingType": "Gypsum & Teak Baffle Slats",
    "lightingType": "Magnetic Track & Linear LEDs",
    "image": "/images/false-ceiling-lighting/wooden-slat-baffle-track-ceiling-mid-range.png",
    "recommendedFor": "Contemporary living rooms & lounges",
    "shortDescription": "Warm teak baffle slats paired with sleek black magnetic track lights and soft perimeter cove glow.",
    "description": "Brings rich natural warmth overhead using evenly spaced teak wood baffle slats inset into a crisp gypsum frame. Lit with modern black magnetic track spotlights and linear LED bars for flexible, gallery-style illumination.",
    "features": [
      "Warm teak wooden baffle slats",
      "Black magnetic track lighting",
      "Recessed linear LED bars",
      "Warm perimeter cove border"
    ]
  },
  {
    "id": 4,
    "slug": "brass-inlay-coffered-ceiling-premium",
    "title": "Brass-Inlay Coffered Ceiling",
    "tier": "Premium",
    "roomType": "Drawing Room",
    "ceilingType": "Multi-Tier Coffered Gypsum",
    "lightingType": "Golden Cove, Spots & Chandelier",
    "image": "/images/false-ceiling-lighting/brass-inlay-coffered-ceiling-premium.png",
    "recommendedFor": "Villas, bungalows & luxury residences",
    "shortDescription": "Grand multi-tier coffered gypsum ceiling edged with brushed brass inlay strips and a sculptural chandelier.",
    "description": "Designed for statement drawing rooms and luxury residences. Deep multi-tier gypsum coffers lined with fine brushed brass inlay strips frame warm golden cove strips, concealed pin spotlights, and a dramatic glass-and-brass centerpiece chandelier.",
    "features": [
      "Multi-tier recessed coffers",
      "Brushed brass inlay trims",
      "Warm golden perimeter cove",
      "Central chandelier reinforcement"
    ]
  },
  {
    "id": 5,
    "slug": "minimalist-bedroom-headboard-cove-essential",
    "title": "Minimalist Bedroom Headboard Cove",
    "tier": "Essential",
    "roomType": "Bedroom",
    "ceilingType": "Single-Edge Gypsum Drop",
    "lightingType": "Indirect Headboard Cove & Spots",
    "image": "/images/false-ceiling-lighting/minimalist-bedroom-headboard-cove-essential.png",
    "recommendedFor": "Master & guest bedrooms",
    "shortDescription": "Glare-free bedroom ceiling with a soft glowing headboard cove wall-wash and subtle warm spotlights.",
    "description": "Built for restful evenings with zero harsh glare in bed. Uses a single minimalist dropped cove along the headboard wall to cast soft indirect mood light downward over wood paneling, supplemented by three tiny dimmable spotlights.",
    "features": [
      "Single-edge headboard cove",
      "Glare-free indirect glow",
      "Dimmable pin spotlights",
      "Sleek wood-blade fan pairing"
    ]
  },
  {
    "id": 6,
    "slug": "magnetic-track-linear-profile-ceiling-mid-range",
    "title": "Magnetic Track & Linear Profile LED Ceiling",
    "tier": "Mid-Range",
    "roomType": "Living & Dining",
    "ceilingType": "Flush Matte White Gypsum",
    "lightingType": "Recessed Linear Profile & Magnetic Track",
    "image": "/images/false-ceiling-lighting/magnetic-track-linear-profile-ceiling-mid-range.png",
    "recommendedFor": "Open-plan modern apartments",
    "shortDescription": "Ultra-clean flush gypsum ceiling crisscrossed by geometric linear LED profiles and slim black magnetic tracks.",
    "description": "Delivers razor-sharp contemporary minimalism across open living and dining zones. Flush recessed aluminum LED profile lines and repositionable black magnetic track spots eliminate bulky fixtures while creating structured architectural flow.",
    "features": [
      "Flush recessed LED profiles",
      "Repositionable magnetic track spots",
      "Seamless matte gypsum finish",
      "Unified living-dining light grid"
    ]
  },
  {
    "id": 7,
    "slug": "ambient-starry-tray-ceiling-premium",
    "title": "Starry Fiber-Optic Tray Ceiling",
    "tier": "Premium",
    "roomType": "Master Bedroom",
    "ceilingType": "Dark Matte Tray with Shadow Gap",
    "lightingType": "Fiber-Optic Stars & Dimmable Amber Cove",
    "image": "/images/false-ceiling-lighting/ambient-starry-tray-ceiling-premium.png",
    "recommendedFor": "Luxury master suites & home theaters",
    "shortDescription": "Recessed dark matte tray ceiling embedded with fiber-optic star points and dimmable amber perimeter cove.",
    "description": "Turns a luxury bedroom or media room into a serene night retreat. Features a recessed matte charcoal ceiling plane dotted with delicate twinkling fiber-optic stars, framed by clean shadow-gap trim and warm amber dimmable cove lighting.",
    "features": [
      "Embedded fiber-optic star field",
      "Dimmable warm amber cove",
      "Crisp shadow-gap borders",
      "Cinema-ready evening mood"
    ]
  },
  {
    "id": 8,
    "slug": "dining-oval-halo-pendant-ceiling-mid-range",
    "title": "Dining Halo Cove & Pendant Ceiling",
    "tier": "Mid-Range",
    "roomType": "Dining Room",
    "ceilingType": "Curved Oval Gypsum Drop",
    "lightingType": "Inner Halo Cove & Glass Pendants",
    "image": "/images/false-ceiling-lighting/dining-oval-halo-pendant-ceiling-mid-range.png",
    "recommendedFor": "Open-plan Indian dining zones",
    "shortDescription": "Curved oval gypsum tray softly lit from within and anchored by three amber glass pendant lamps.",
    "description": "Visually defines the dining table in open apartments without adding walls or partitions. A smooth oval recessed halo with continuous inner cove glow frames three warm amber glass pendant lamps hanging cleanly over the table.",
    "features": [
      "Sculpted oval gypsum halo",
      "360° warm inner cove strip",
      "Triple amber glass pendants",
      "Defined open-plan zoning"
    ]
  },
  {
    "id": 9,
    "slug": "kitchen-profile-panel-led-ceiling-essential",
    "title": "Kitchen Profile & Panel LED Ceiling",
    "tier": "Essential",
    "roomType": "Kitchen",
    "ceilingType": "Moisture-Resistant Gypsum",
    "lightingType": "Square LED Panels & Linear Profile",
    "image": "/images/false-ceiling-lighting/kitchen-profile-panel-led-ceiling-essential.png",
    "recommendedFor": "Modular kitchens of all sizes",
    "shortDescription": "Moisture-resistant kitchen gypsum ceiling with shadowless neutral-white LED panels and linear strip lighting.",
    "description": "Engineered for bright, safe daily cooking. Combines moisture-resistant matte gypsum board with flush neutral-white square LED panels and a continuous recessed linear profile strip to eliminate counter shadows.",
    "features": [
      "Moisture-resistant gypsum board",
      "Shadowless neutral-white LEDs",
      "Continuous counter profile strip",
      "Flush easy-to-clean panels"
    ]
  },
  {
    "id": 10,
    "slug": "backlit-cnc-jali-foyer-ceiling-premium",
    "title": "Backlit CNC Jali Foyer Ceiling",
    "tier": "Premium",
    "roomType": "Entrance Foyer",
    "ceilingType": "Gypsum Frame & Teak CNC Jali",
    "lightingType": "Warm Backlit Golden LED",
    "image": "/images/false-ceiling-lighting/backlit-cnc-jali-foyer-ceiling-premium.png",
    "recommendedFor": "Grand apartment foyers & corridors",
    "shortDescription": "Intricate teak CNC-cut geometric jali ceiling panel softly backlit with warm golden ambient LED glow.",
    "description": "Makes an unforgettable first impression right at the entrance door. Custom-cut geometric teak veneer jali panels sit recessed inside clean white gypsum moldings, gently backlit by warm diffused LED sheets and framed with perimeter cove strips.",
    "features": [
      "Custom CNC geometric jali",
      "Diffused warm golden backlighting",
      "Teak & white gypsum framing",
      "Statement entrance ambiance"
    ]
  },
  {
    "id": 11,
    "slug": "office-baffle-linear-led-ceiling-mid-range",
    "title": "Office Acoustic Baffle & Linear Ceiling",
    "tier": "Mid-Range",
    "roomType": "Office",
    "ceilingType": "Acoustic Wooden Baffles & Open Plenum",
    "lightingType": "Suspended Geometric Linear LEDs",
    "image": "/images/false-ceiling-lighting/office-baffle-linear-led-ceiling-mid-range.png",
    "recommendedFor": "Corporate offices, studios & co-working",
    "shortDescription": "Modern acoustic wooden baffle ceiling paired with suspended rectangular linear LED fixtures for crisp task light.",
    "description": "Combines sound absorption with high visual impact for modern Indian workplaces. Parallel wood-finish acoustic baffles hide overhead ducting cleanly while suspended rectangular linear LED loops deliver uniform, eye-friendly daylight illumination.",
    "features": [
      "Sound-absorbing wood baffles",
      "Suspended geometric LED loops",
      "Low-glare daylight-balanced light",
      "Clean MEP & AC integration"
    ]
  },
  {
    "id": 12,
    "slug": "layered-ambient-mood-lounge-ceiling-premium",
    "title": "Layered Ambient Mood Lighting",
    "tier": "Premium",
    "roomType": "Living Lounge",
    "ceilingType": "Multi-Layer Gypsum & Wall-Washer Slot",
    "lightingType": "Dimmable Amber Cove & Wall Washers",
    "image": "/images/false-ceiling-lighting/layered-ambient-mood-lounge-ceiling-premium.png",
    "recommendedFor": "Luxury living rooms & entertainment lounges",
    "shortDescription": "Evening mood lighting scheme blending dimmed amber cove glow, stone wall-washers, and pin spotlights.",
    "description": "Curated for effortless day-to-evening ambience. Layers dimmable amber indirect cove lighting across a stepped ceiling with recessed wall-washer beams grazing a fluted travertine wall and narrow-beam pin spotlights focused on seating.",
    "features": [
      "Multi-zone dimmable lighting",
      "Recessed stone wall-washers",
      "Warm amber indirect cove",
      "Anti-glare pin spotlights"
    ]
  }
];
