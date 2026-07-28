/**
 * SINGLE SOURCE OF TRUTH — personal facts.
 *
 * Transcribed verbatim from "Mouhannad Alkhodor 2026.pdf" (2026-07-27).
 * Anything marked NEEDS-CONFIRMATION was inferred, not taken from the CV.
 *
 * RULE FOR ALL AGENTS: never hardcode a fact about Mouhannad in a component.
 * Import it from here. If a fact is missing, add it here first.
 */

export const profile = {
  // CV renders the surname as "Al-khodor"; the work email uses "alkhodor" and
  // LinkedIn uses "mouhannadkhodor". NEEDS-CONFIRMATION on preferred casing.
  name: "Mouhannad Al-Khodor",
  firstName: "Mouhannad",
  initials: "MA",

  role: "Technical Lead & Senior Full-Stack Engineer",
  shortRole: "Technical Lead",

  location: "Beirut, Lebanon",
  locationShort: "Beirut",
  timezone: "Asia/Beirut",

  // Personal address from the CV — the public contact for this portfolio.
  email: "mouhannad.m.kh98@gmail.com",
  phone: "+961 79 138 218",
  phoneHref: "+96179138218",

  availability: {
    open: true,
    label: "Open to Technical Lead & Senior Full-Stack roles",
    short: "Available for new opportunities",
  },

  /** The positioning line. Used in the hero and as the OG description. */
  headline: "I build enterprise systems that make complex information legible.",

  /**
   * Three progressively longer bios. Pick by surface:
   *  micro → nav/footer/OG · short → home + cards · long → /about
   * Derived from the CV summary; claims are not embellished beyond it.
   */
  bio: {
    micro:
      "Technical Lead and Senior Full-Stack Engineer specialising in Next.js, React and Node.js.",
    short:
      "Technical Lead and Senior Full-Stack Engineer with expertise in Next.js, React, Node.js and scalable system architecture. I lead teams, deliver enterprise-grade solutions, and turn business requirements into high-performance products.",
    long: [
      "I'm a Technical Lead and Senior Full-Stack Engineer based in Beirut, with expertise in Next.js, React, Node.js and scalable system architecture.",
      "Most of my work lives in the enterprise: correspondence tracking platforms, secure document management with role-based access control, and business intelligence dashboards. These are systems where a lot of information has to stay accurate, findable and permissioned — and where the interface is what decides whether people actually use them.",
      "I'm experienced in leading teams, delivering enterprise-grade solutions, and transforming business requirements into high-performance products. Day to day that means sitting between stakeholders and engineers: translating functional requirements into clear technical specifications, defining solution architecture, reviewing code, and holding a standard.",
      "I'm passionate about innovation, clean architecture and solving complex technical challenges. I'm looking for new opportunities to lead impactful projects, drive technical excellence, and contribute to the growth of forward-thinking organisations.",
    ],
  },

  /** What he actually did, phrased as capabilities rather than duties. */
  focus: [
    "Technical leadership & delivery",
    "Enterprise web architecture",
    "Data visualisation & BI dashboards",
    "Secure document & workflow systems",
  ],
} as const;

export const socials = [
  {
    label: "LinkedIn",
    handle: "in/mouhannadkhodor",
    href: "https://www.linkedin.com/in/mouhannadkhodor",
    primary: true,
  },
  {
    label: "Email",
    handle: profile.email,
    href: `mailto:${profile.email}`,
    primary: true,
  },
  {
    label: "Phone",
    handle: profile.phone,
    href: `tel:${profile.phoneHref}`,
    primary: false,
  },
] as const;

export const languages = [
  { name: "English", level: "Fluent" },
  { name: "Arabic", level: "Fluent" },
] as const;

export const education = [
  {
    credential:
      "Technical License (equivalent to a Bachelor's degree) in Programming",
    institution: "IPNET — National Educational Institute of Technical Teaching",
    location: "Tripoli",
    date: "05/2018",
    year: "2018",
  },
] as const;
