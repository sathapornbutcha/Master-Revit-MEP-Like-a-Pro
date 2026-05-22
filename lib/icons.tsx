import {
  Building2, Zap, Bot, Lightbulb, Rocket, Wrench, BookMarked, type LucideIcon,
} from "lucide-react";

// Category key → lucide icon (matches the homepage cards).
export const CATEGORY_ICON: Record<string, LucideIcon> = {
  "getting-started": Rocket,
  "core": Building2,
  "mep": Zap,
  "automation": Bot,
  "tips": Lightbulb,
  "troubleshooting": Wrench,
  "reference": BookMarked,
};

export function iconFor(key: string): LucideIcon {
  return CATEGORY_ICON[key] ?? BookMarked;
}
