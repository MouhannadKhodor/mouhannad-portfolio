/**
 * SINGLE SOURCE OF TRUTH — work history.
 * Transcribed verbatim from "Mouhannad Alkhodor 2026.pdf" (2026-07-27).
 * Bullets are the CV's own wording, lightly punctuated. Do not embellish.
 *
 * NOTE: Axis (05/2024–Present, part-time) overlaps FourO (03/2024–04/2025,
 * contractor). That is what the CV states and is intentional — concurrent
 * part-time and contract engagements. Do not "fix" the dates.
 */

export type Employment = {
  slug: string;
  company: string;
  role: string;
  engagement: "Full-time" | "Part-time" | "Contractor";
  location: string;
  start: string; // MM/YYYY
  end: string | null; // null = present
  period: string; // display string, exactly as the CV shows it
  /** One line that says why this role mattered. Used on compact surfaces. */
  summary: string;
  highlights: string[];
  stack: string[];
};

export const experience: Employment[] = [
  {
    slug: "axis-software-solutions",
    company: "Axis Software Solutions",
    role: "Technical Lead",
    engagement: "Part-time",
    location: "Beirut",
    start: "05/2024",
    end: null,
    period: "05/2024 — Present",
    summary:
      "Leading front-end architecture for an enterprise correspondence tracking platform, and acting as the bridge between business stakeholders and engineering.",
    highlights: [
      "Led the front-end development of a correspondence tracking platform built with React and Next.js, coordinating with engineering and product teams to deliver a scalable solution that improved performance, usability and accessibility for enterprise users.",
      "Acted as a technical point of contact between business stakeholders and the development team, translating functional requirements into clear technical specifications and guiding implementation.",
      "Oversaw the design and rollout of a secure document management module with file upload, retrieval and role-based access control (RBAC), ensuring alignment with business and security requirements.",
      "Collaborated closely with the CTO, backend engineers, UI/UX designers and business analysts to define solution architecture, clarify requirements and ensure successful feature delivery.",
      "Contributed to technical decision-making, code reviews and development standards, helping maintain quality, scalability and consistency across the team.",
      "Participated in Agile sprint planning and cross-team coordination using Jira and Bitbucket, supporting release planning, issue resolution and communication across stakeholders.",
    ],
    stack: ["Next.js", "React", "TypeScript", "RBAC", "Jira", "Bitbucket"],
  },
  {
    slug: "fouro-solutions",
    company: "FourO Solutions",
    role: "Full Stack Software Developer",
    engagement: "Contractor",
    location: "Spain",
    start: "03/2024",
    end: "04/2025",
    period: "03/2024 — 04/2025",
    summary:
      "Sole owner of a data visualisation platform end to end — requirements through deployment.",
    highlights: [
      "Designed and developed a data visualisation platform, enabling stakeholders to transform complex data into actionable business insights through interactive dashboards.",
      "Owned the full software lifecycle from requirements gathering to deployment, reducing delivery dependencies and ensuring timely project execution.",
      "Architected a scalable and maintainable solution that supported business growth and simplified future enhancements.",
    ],
    stack: ["Next.js", "Node.js", "Data Visualisation", "REST APIs"],
  },
  {
    slug: "ampersand-holding",
    company: "Ampersand Holding",
    role: "Full Stack Software Developer",
    engagement: "Full-time",
    location: "Beirut",
    start: "01/2022",
    end: "06/2024",
    period: "01/2022 — 06/2024",
    summary:
      "Built document management, correspondence tracking and BI products for enterprise departments.",
    highlights: [
      "Developed enterprise document management, correspondence tracking and business intelligence solutions that streamlined operations and improved information accessibility across departments.",
      "Delivered workflow automation and reporting features that reduced manual processes and enhanced data-driven decision-making.",
      "Collaborated within Agile teams to build scalable business applications, contributing to successful releases and long-term platform maintainability.",
    ],
    stack: ["Next.js", "Node.js", "Workflow Automation", "Reporting", "Agile"],
  },
];

/** Career span, computed so it never goes stale. */
export const careerStart = 2022;
export function yearsOfExperience(now = new Date()): number {
  return Math.max(1, now.getFullYear() - careerStart);
}
