import {
  Wrench,
  Zap,
  Car,
  GraduationCap,
  Sparkles,
  Paintbrush,
  Hammer,
  Snowflake,
  Settings,
  Bug,
  Camera,
  Hand,
  type LucideIcon,
} from "lucide-react";

/**
 * Maps a category's icon key (as stored in the `Category.icon` column)
 * to a lucide icon. Falls back to a generic wrench.
 */
const ICON_MAP: Record<string, LucideIcon> = {
  wrench: Wrench,
  zap: Zap,
  car: Car,
  "graduation-cap": GraduationCap,
  sparkles: Sparkles,
  paintbrush: Paintbrush,
  hammer: Hammer,
  snowflake: Snowflake,
  tool: Settings,
  bug: Bug,
  cctv: Camera,
  handyman: Hand,
  hand: Hand,
  camera: Camera,
};

export function getCategoryIcon(icon: string | null | undefined): LucideIcon {
  if (!icon) return Wrench;
  return ICON_MAP[icon] ?? Wrench;
}

/** Per-category tint used for card accents. Falls back to the brand accent. */
const ICON_TINT: Record<string, string> = {
  plumber: "bg-sky-100 text-sky-600",
  electrician: "bg-amber-100 text-amber-600",
  mechanic: "bg-orange-100 text-orange-600",
  tutor: "bg-violet-100 text-violet-600",
  cleaner: "bg-teal-100 text-teal-600",
  painter: "bg-rose-100 text-rose-600",
  carpenter: "bg-amber-100 text-amber-700",
  "ac-technician": "bg-cyan-100 text-cyan-600",
  "appliance-repair": "bg-slate-200 text-slate-700",
  "pest-control": "bg-lime-100 text-lime-700",
  "cctv-installer": "bg-indigo-100 text-indigo-600",
  handyman: "bg-blue-100 text-blue-600",
};

export function getCategoryTint(slug: string | null | undefined): string {
  if (!slug) return "bg-accent/10 text-accent";
  return ICON_TINT[slug] ?? "bg-accent/10 text-accent";
}
