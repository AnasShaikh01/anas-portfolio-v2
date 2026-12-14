export interface JourneyItem {
  id: string;
  year: string;
  range: string;
  role: string;
  company: string;
  summary: string;
  highlights: readonly string[];
  tools: readonly string[];
}

export const JOURNEY_ITEMS: readonly JourneyItem[] = [
  {
    id: "freelance-developer",
    year: "2026",
    range: "Jan 2026 — Present",
    role: "Full Stack Developer",
    company: "Freelance Developer",
    summary:
      "Designing and delivering end-to-end web products and client platforms from initial architecture through production deployment. Focused on clean frontend interfaces, relational data modeling, and reliable backend integrations.",
    highlights: [
      "Architected and shipped full-stack web applications for clients",
      "Designed normalized relational database schemas and authentication flows",
      "Built responsive, accessible frontend interfaces in Next.js and TypeScript",
      "Managed production deployment, performance optimization, and iteration",
    ],
    tools: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL"],
  },
  {
    id: "futurenixmedia",
    year: "2024",
    range: "Dec 2024 — Feb 2025",
    role: "Web Developer Intern",
    company: "FutureNixMedia",
    summary:
      "Developed and maintained responsive client websites and reusable UI components across active agency projects. Collaborated with design and delivery teams to translate layouts into production ready web pages.",
    highlights: [
      "Built responsive layouts across desktop, tablet, and mobile viewports",
      "Created reusable frontend components to streamline client delivery",
      "Integrated custom styling, forms, and third-party site workflows",
      "Maintained and updated existing client web properties",
    ],
    tools: ["React", "Next.js", "JavaScript", "WordPress", "CSS"],
  },
  {
    id: "a-z-it-solutions",
    year: "2022",
    range: "Jul 2022 — Sep 2022",
    role: "Hardware Technician Intern",
    company: "A-Z IT Solutions",
    summary:
      "Diagnosed and resolved desktop hardware, operating system, and local networking issues across client workstations. Built practical foundations in system assembly, fault isolation, and technical troubleshooting.",
    highlights: [
      "Diagnosed hardware component failures and performed system repairs",
      "Assembled, configured, and tested workstation builds",
      "Resolved operating system, driver, and local network connectivity issues",
      "Provided hands-on technical support and preventive maintenance",
    ],
    tools: ["System Assembly", "Diagnostics", "Networking", "OS Troubleshooting"],
  },
] as const;