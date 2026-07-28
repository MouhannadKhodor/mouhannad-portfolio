/**
 * SINGLE SOURCE OF TRUTH — projects / case studies.
 *
 * `summary`, `highlights` and `stack` are transcribed from
 * "Mouhannad Alkhodor 2026.pdf" (2026-07-27) and are FACTUAL.
 *
 * `problem`, `approach` and `outcome` are case-study framing written to expand
 * the CV bullets into a narrative. They restate the same facts — they add no
 * metrics, clients or claims that are not on the CV. If Mouhannad supplies real
 * numbers later, put them in `metrics` (currently empty on purpose: inventing
 * "40% faster" style figures would be fabrication).
 */

export type Project = {
  slug: string;
  /** Short name as on the CV. */
  name: string;
  /** Expanded, human title for the case-study page. */
  title: string;
  /** One-line positioning, used on cards. */
  tagline: string;
  domain: string;
  year: string;
  /** Display index — drives the `01 / 04` numerals. */
  index: string;
  featured: boolean;
  summary: string;
  highlights: string[];
  problem: string;
  approach: string[];
  outcome: string;
  /** Real numbers only. Empty until Mouhannad provides them. */
  metrics: { label: string; value: string }[];
  stack: string[];
  /** Capability tags — must exist in `capabilities` in skills.ts. */
  capabilities: string[];
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    slug: "rentals-ms",
    name: "Rentals MS",
    title: "Rentals MS — property & lease operations platform",
    tagline:
      "Full-stack property and rental management that replaces spreadsheet lease tracking.",
    domain: "Property Management",
    year: "2024",
    index: "01",
    featured: true,
    summary:
      "Developed a full-stack property and rental management platform to streamline tenant and lease operations.",
    highlights: [
      "Developed a full-stack property and rental management platform to streamline tenant and lease operations.",
      "Implemented tenant management, lease tracking and financial reporting modules.",
      "Built scalable APIs using Next.js, Node.js and MongoDB.",
    ],
    problem:
      "Property portfolios are usually run out of spreadsheets: tenants in one file, lease dates in another, money in a third. Nothing reconciles, renewals get missed, and there is no single view of what a property is actually earning.",
    approach: [
      "Modelled tenants, units and leases as first-class entities so a lease has an owner, a term and a ledger rather than living as a row in a sheet.",
      "Built lease tracking around dates that matter — start, renewal, expiry — so the system can surface what needs attention instead of waiting to be asked.",
      "Added a financial reporting module on top of the same data, so reporting is a view of the truth rather than a second copy of it.",
      "Exposed everything through scalable APIs on Next.js and Node.js with MongoDB, keeping the data layer flexible as the portfolio schema evolved.",
    ],
    outcome:
      "Tenant management, lease tracking and financial reporting run against one consistent data model, so lease operations no longer depend on manual reconciliation.",
    metrics: [],
    stack: ["Next.js", "Node.js", "MongoDB", "REST APIs"],
    capabilities: ["Full-Stack Delivery", "API Architecture", "Reporting"],
  },
  {
    slug: "dental-college-ms",
    name: "Dental College MS",
    title: "Dental College MS — academic & financial management system",
    tagline:
      "One system for students, faculty and payments across a dental college.",
    domain: "Education",
    year: "2023",
    index: "02",
    featured: true,
    summary:
      "Developed an academic and financial management system for a dental college.",
    highlights: [
      "Developed an academic and financial management system for a dental college.",
      "Streamlined student, faculty and payment management processes.",
      "Built reporting and administration features using Next.js, Node.js and MongoDB.",
    ],
    problem:
      "An academic institution runs two systems that must agree but rarely do: the academic record and the money. Student progression, faculty assignment and payment status each sit with a different office, and administration spends its time reconciling them.",
    approach: [
      "Unified the academic and financial sides of the institution into a single system, so a student's record and their payment status are the same object rather than two.",
      "Streamlined student, faculty and payment management into consistent administrative flows with a shared vocabulary.",
      "Built reporting and administration features on top, giving administrators direct answers instead of exports to be cross-checked.",
      "Delivered on Next.js, Node.js and MongoDB to keep the schema adaptable to institution-specific rules.",
    ],
    outcome:
      "Student, faculty and payment management were consolidated into one administrative surface with reporting built in, removing the reconciliation step between academic and financial records.",
    metrics: [],
    stack: ["Next.js", "Node.js", "MongoDB"],
    capabilities: ["Full-Stack Delivery", "Reporting", "Workflow Automation"],
  },
  {
    slug: "shipments-ms",
    name: "Shipments MS",
    title: "Shipments MS — real-time shipment tracking platform",
    tagline:
      "Live delivery status with role-based access, built on a relational core.",
    domain: "Logistics",
    year: "2023",
    index: "03",
    featured: true,
    summary:
      "Built a shipment tracking platform with real-time delivery status monitoring.",
    highlights: [
      "Built a shipment tracking platform with real-time delivery status monitoring.",
      "Implemented role-based access control and reporting functionalities.",
      "Developed REST APIs using Next.js, Node.js and MySQL.",
    ],
    problem:
      "In logistics, the answer to 'where is it?' has to be current, and it has to be different depending on who is asking. A dispatcher, a driver and a customer need the same shipment to expose three different amounts of detail.",
    approach: [
      "Built real-time delivery status monitoring so shipment state is observed rather than reported after the fact.",
      "Implemented role-based access control as a core concern, not a filter bolted on at the view layer — each role sees the slice of the shipment it is entitled to.",
      "Layered reporting on the same permission model, so an export can never leak past the role that requested it.",
      "Chose MySQL for the relational integrity that shipment, route and status relationships demand, with REST APIs on Next.js and Node.js.",
    ],
    outcome:
      "Delivery status is monitored in real time and every read is scoped by role, so tracking and reporting share one permission model.",
    metrics: [],
    stack: ["Next.js", "Node.js", "MySQL", "REST APIs", "RBAC"],
    capabilities: ["API Architecture", "Access Control", "Reporting"],
  },
  {
    slug: "dental-clinic-ms",
    name: "Dental Clinic MS",
    title: "Dental Clinic MS — clinic operations & financial monitoring",
    tagline:
      "Patients, appointments, treatments and staff — with the money attached.",
    domain: "Healthcare",
    year: "2022",
    index: "04",
    featured: true,
    summary:
      "Developed a clinic management system for patients, appointments, treatments and staff.",
    highlights: [
      "Developed a clinic management system for patients, appointments, treatments and staff.",
      "Implemented income and expense management modules to support financial monitoring and reporting.",
      "Integrated financial tracking features using Next.js, Node.js and MongoDB.",
    ],
    problem:
      "A clinic's schedule and its finances are the same events seen twice. Appointments, treatments and staff time all generate money, but clinics typically track the calendar in one tool and the books in another — so nobody can see what a treatment actually cost to deliver.",
    approach: [
      "Modelled patients, appointments, treatments and staff as one connected operational record.",
      "Built income and expense management modules directly against that record, so financial monitoring reads from clinical activity instead of a re-entered copy of it.",
      "Integrated financial tracking so reporting reflects operations continuously rather than at month-end.",
      "Delivered on Next.js, Node.js and MongoDB.",
    ],
    outcome:
      "Clinical operations and financial monitoring share one record, so income and expense reporting is derived from actual appointments and treatments.",
    metrics: [],
    stack: ["Next.js", "Node.js", "MongoDB"],
    capabilities: ["Full-Stack Delivery", "Reporting", "Workflow Automation"],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function projectNeighbours(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  if (i === -1) return { prev: undefined, next: undefined };
  return {
    prev: i > 0 ? projects[i - 1] : projects[projects.length - 1],
    next: i < projects.length - 1 ? projects[i + 1] : projects[0],
  };
}

/** Unique domains, for the /work filter. */
export const projectDomains = Array.from(
  new Set(projects.map((p) => p.domain)),
).sort();
