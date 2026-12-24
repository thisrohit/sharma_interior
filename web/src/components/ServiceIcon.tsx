import { Palette, ChefHat, Lightbulb, DoorOpen, Hammer, Building2, type LucideIcon } from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  Palette,
  ChefHat,
  Lightbulb,
  DoorOpen,
  Hammer,
  Building2,
};

export function ServiceIcon({ name, size = 22 }: { name: string | null; size?: number }) {
  const Icon = (name && ICONS[name]) || Palette;
  return <Icon size={size} />;
}
