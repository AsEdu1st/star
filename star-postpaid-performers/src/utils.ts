import { StaffMember } from "./types";

/**
 * Calculates how many days are remaining from today to the end date (inclusive of today).
 * If the end date is today or in the past, returns 1 to avoid division by zero or negative days.
 */
export function getDaysRemaining(endDateStr: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const end = new Date(endDateStr);
  end.setHours(0, 0, 0, 0);
  
  const diffTime = end.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1; // +1 to count today as a full working day
  
  return diffDays <= 0 ? 1 : diffDays;
}

/**
 * Calculates connections needed per day to reach the target of 60.
 */
export function getConnectionsNeededPerDay(
  currentCount: number,
  targetCount: number,
  daysRemaining: number
): number {
  const needed = targetCount - currentCount;
  if (needed <= 0) return 0;
  
  const perDay = needed / daysRemaining;
  // Return rounded to 1 decimal place
  return Math.ceil(perDay * 10) / 10;
}

/**
 * Extract initials from a name (e.g. Kasun Perera -> KP)
 */
export function getInitials(name: string): string {
  if (!name) return "ST";
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

/**
 * Generates a pleasant, visually consistent background color/gradient preset based on staff member's ID or name
 */
const ACCENT_COLORS = [
  { text: "text-blue-400", bg: "bg-blue-950/40", border: "border-blue-500/30", glow: "shadow-blue-500/20" },
  { text: "text-emerald-400", bg: "bg-emerald-950/40", border: "border-emerald-500/30", glow: "shadow-emerald-500/20" },
  { text: "text-pink-400", bg: "bg-pink-950/40", border: "border-pink-500/30", glow: "shadow-pink-500/20" },
  { text: "text-violet-400", bg: "bg-violet-950/40", border: "border-violet-500/30", glow: "shadow-violet-500/20" },
  { text: "text-amber-400", bg: "bg-amber-950/40", border: "border-amber-500/30", glow: "shadow-amber-500/20" },
  { text: "text-cyan-400", bg: "bg-cyan-950/40", border: "border-cyan-500/30", glow: "shadow-cyan-500/20" },
  { text: "text-orange-400", bg: "bg-orange-950/40", border: "border-orange-500/30", glow: "shadow-orange-500/20" },
  { text: "text-lime-400", bg: "bg-lime-950/40", border: "border-lime-500/30", glow: "shadow-lime-500/20" },
];

export function getAvatarColorScheme(id: string) {
  const index = Math.abs(id.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0)) % ACCENT_COLORS.length;
  return ACCENT_COLORS[index];
}
