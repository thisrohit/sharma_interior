import { interiorDesignCategories } from "./interiorDesigns";
import { commercialFitoutCategories } from "./commercialFitout";
import { falseCeilingLightingCategories } from "./falseCeilingLighting";
import { homeRenovationCategories } from "./homeRenovation";
import { wardrobeStorageCategories } from "./wardrobeStorage";

export interface ShowcaseItem {
  id: number;
  slug: string;
  title: string;
  image: string;
  tier?: string;
  recommendedFor?: string;
  shortDescription?: string;
  description?: string;
  features?: string[];
  [key: string]: unknown;
}

export interface ShowcaseConfig {
  key: string;
  title: string;
  eyebrow: string;
  subtitle: string;
  items: ShowcaseItem[];
  metaKeys: { key: string; label: string }[];
}

export const SHOWCASES: Record<string, ShowcaseConfig> = {
  "interior-design": {
    key: "interior-design",
    title: "Interior Design",
    eyebrow: "Complete Interiors",
    subtitle:
      "End-to-end interior design for homes and offices — from compact 2BHKs to luxury suites and corporate floors.",
    items: interiorDesignCategories as unknown as ShowcaseItem[],
    metaKeys: [
      { key: "spaceType", label: "Space" },
      { key: "scope", label: "Scope" },
      { key: "finish", label: "Finish" },
    ],
  },
  "commercial-fitout": {
    key: "commercial-fitout",
    title: "Commercial Fit-Out",
    eyebrow: "Workplace & Retail",
    subtitle:
      "Offices, showrooms, clinics and hospitality spaces designed to work as hard as they look.",
    items: commercialFitoutCategories as unknown as ShowcaseItem[],
    metaKeys: [
      { key: "sector", label: "Sector" },
      { key: "finish", label: "Finish" },
    ],
  },
  "false-ceiling-lighting": {
    key: "false-ceiling-lighting",
    title: "False Ceiling & Lighting",
    eyebrow: "Ceilings & Light",
    subtitle:
      "Gypsum, cove, profile and baffle ceilings with layered lighting — the detail that transforms a room.",
    items: falseCeilingLightingCategories as unknown as ShowcaseItem[],
    metaKeys: [
      { key: "roomType", label: "Room" },
      { key: "ceilingType", label: "Ceiling" },
      { key: "lightingType", label: "Lighting" },
    ],
  },
  "home-renovation": {
    key: "home-renovation",
    title: "Home Renovation",
    eyebrow: "Renovate & Remodel",
    subtitle:
      "From paint-and-light refreshes to full structural remodels — breathe new life into your existing home.",
    items: homeRenovationCategories as unknown as ShowcaseItem[],
    metaKeys: [
      { key: "roomType", label: "Space" },
      { key: "renovationScope", label: "Scope" },
    ],
  },
  "wardrobe-storage": {
    key: "wardrobe-storage",
    title: "Wardrobe & Storage",
    eyebrow: "Storage Solutions",
    subtitle:
      "Walk-in wardrobes, TV units, study walls and smart storage — every inch of your home, working for you.",
    items: wardrobeStorageCategories as unknown as ShowcaseItem[],
    metaKeys: [
      { key: "category", label: "Type" },
      { key: "finish", label: "Finish" },
      { key: "hardware", label: "Hardware" },
    ],
  },
};
