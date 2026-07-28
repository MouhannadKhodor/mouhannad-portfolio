import { profile } from "./profile";

/**
 * Site-level configuration: canonical URL, navigation, metadata defaults.
 * NEEDS-CONFIRMATION: `url` is a placeholder until the real domain is chosen.
 * Set NEXT_PUBLIC_SITE_URL in the environment to override it.
 */
export const site = {
  name: profile.name,
  title: `${profile.name} — ${profile.role}`,
  titleTemplate: `%s — ${profile.name}`,
  description: profile.bio.short,
  url:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
    "https://mouhannad.dev",
  locale: "en_US",
  themeColorLight: "#f8f7f4",
  themeColorDark: "#191b21",
} as const;

export type NavItem = {
  label: string;
  href: string;
  /** Mono index shown in the nav overlay and footer. */
  index: string;
};

export const navigation: NavItem[] = [
  { label: "Index", href: "/", index: "00" },
  { label: "Work", href: "/work", index: "01" },
  { label: "About", href: "/about", index: "02" },
  { label: "Services", href: "/services", index: "03" },
  { label: "Résumé", href: "/resume", index: "04" },
  { label: "Contact", href: "/contact", index: "05" },
];

/** Sections on the home page, in order. Drives the section index numerals. */
export const homeSections = [
  { id: "intro", index: "00", label: "Intro" },
  { id: "work", index: "01", label: "Selected Work" },
  { id: "capabilities", index: "02", label: "Capabilities" },
  { id: "experience", index: "03", label: "Experience" },
  { id: "contact", index: "04", label: "Contact" },
] as const;
