/**
 * SINGLE SOURCE OF TRUTH — skills & capabilities.
 * `skillGroups` is transcribed verbatim from "Mouhannad Alkhodor 2026.pdf".
 * `capabilities` is the services framing for /services — derived from the CV's
 * stated responsibilities, not invented.
 */

export type SkillGroup = {
  label: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    label: "Frontend",
    items: [
      "Next.js",
      "React.js",
      "TypeScript",
      "JavaScript",
      "Redux",
      "HTML5",
      "CSS3",
    ],
  },
  {
    label: "Backend",
    items: ["Node.js", "Express.js", "REST APIs", "Sequelize"],
  },
  {
    label: "Databases",
    items: ["MongoDB", "PostgreSQL", "MySQL"],
  },
  {
    label: "DevOps & Tools",
    items: [
      "Docker",
      "CI/CD Pipelines",
      "Azure DevOps",
      "Git",
      "GitHub",
      "Bitbucket",
    ],
  },
  {
    label: "Testing",
    items: ["Jest", "Vitest", "E2E"],
  },
  {
    label: "Methodologies",
    items: ["Agile", "Scrum"],
  },
];

/** Flat list for the hero marquee. Order is deliberate — strongest first. */
export const marqueeStack = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "Express",
  "MongoDB",
  "PostgreSQL",
  "MySQL",
  "Docker",
  "CI/CD",
  "Azure DevOps",
  "Redux",
  "Sequelize",
  "Jest",
  "Vitest",
  "Agile",
] as const;

/**
 * Services offered — each maps to evidence in `experience.ts` / `projects.ts`.
 * `evidence` holds slugs so /services can link to proof instead of asserting.
 */
export type Capability = {
  id: string;
  index: string;
  title: string;
  summary: string;
  detail: string;
  deliverables: string[];
  /** Slugs from experience.ts or projects.ts that prove this. */
  evidence: string[];
};

export const capabilities: Capability[] = [
  {
    id: "technical-leadership",
    index: "01",
    title: "Technical Leadership",
    summary:
      "Standing between stakeholders and engineers, and holding a standard.",
    detail:
      "Acting as the technical point of contact for a product: translating functional requirements into clear specifications, guiding implementation, running code reviews and setting development standards so quality and consistency survive team growth.",
    deliverables: [
      "Requirement-to-specification translation",
      "Solution architecture definition",
      "Code review & development standards",
      "Agile sprint planning and release coordination",
    ],
    evidence: ["axis-software-solutions"],
  },
  {
    id: "enterprise-frontend",
    index: "02",
    title: "Enterprise Frontend Architecture",
    summary:
      "Next.js and React front ends that stay fast and usable at enterprise scale.",
    detail:
      "Leading front-end development for platforms that carry real operational load — structuring the application so performance, usability and accessibility hold up as features and users accumulate.",
    deliverables: [
      "Next.js / React application architecture",
      "Performance and accessibility improvement",
      "Design-system and component-library work",
      "Cross-team coordination with product and design",
    ],
    evidence: ["axis-software-solutions", "shipments-ms"],
  },
  {
    id: "data-visualisation",
    index: "03",
    title: "Data Visualisation & BI",
    summary: "Turning complex data into dashboards people act on.",
    detail:
      "Designing and building interactive dashboards that let stakeholders transform complex data into actionable business insight — owned end to end from requirements gathering through deployment.",
    deliverables: [
      "Interactive dashboard design and build",
      "Reporting and analytics modules",
      "Full lifecycle ownership: requirements → deployment",
    ],
    evidence: ["fouro-solutions", "ampersand-holding"],
  },
  {
    id: "secure-systems",
    index: "04",
    title: "Secure Document & Workflow Systems",
    summary:
      "Document management, RBAC and workflow automation for regulated operations.",
    detail:
      "Building the systems that move controlled information through an organisation: secure upload and retrieval, role-based access control, correspondence tracking, and workflow automation that removes manual steps.",
    deliverables: [
      "Secure document management (upload, retrieval, RBAC)",
      "Correspondence and case tracking platforms",
      "Workflow automation and approval flows",
      "Role-scoped reporting",
    ],
    evidence: ["axis-software-solutions", "ampersand-holding", "shipments-ms"],
  },
];
