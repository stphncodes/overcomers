/* Shared domain types for JCFOLOM — Overcomers Assembly */

import type { LucideIcon } from "lucide-react";

export interface NavLink {
  label: string;
  href: string;
}

export interface ServiceTime {
  name: string;
  day: string;
  time: string;
}

export type SocialKey = "facebook" | "youtube" | "instagram" | "whatsapp";

export interface SocialLink {
  label: string;
  href: string;
  key: SocialKey;
}

export interface Stat {
  /** Numeric target counted up by GSAP. Use 0 with `staticLabel` for non-numeric. */
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  /** When set, overrides the counted number (e.g. "Since"). */
  staticLabel?: string;
}

export type SermonCategory = "Sunday" | "Bible Study" | "Special";

export interface Sermon {
  id: string;
  title: string;
  speaker: string;
  scripture: string;
  date: string; // ISO date
  category: SermonCategory;
  durationMinutes: number;
  youtubeId?: string;
  description: string;
}

export interface Ministry {
  id: string;
  name: string;
  tagline: string;
  description: string;
  icon: LucideIcon;
  meets: string;
}

export interface ChurchEvent {
  id: string;
  title: string;
  date: string; // ISO date
  time: string;
  location: string;
  description: string;
  recurring?: boolean;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
}

export interface CoreValue {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface TimelineMilestone {
  year: string;
  title: string;
  description: string;
}

export interface Leader {
  name: string;
  role: string;
  bio: string;
  image?: string;
}

export interface GivingTier {
  id: string;
  amount: number;
  label: string;
  description: string;
}

export interface ChurchLocation {
  id: string;
  name: string;
  role: string;
  address: string;
  city: string;
  state: string;
  mapQuery: string;
}
