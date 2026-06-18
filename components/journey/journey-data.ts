export interface JourneyItem {
  chapter: string;
  year: string;
  company: string;
  role: string;
  duration: string;
  summary: string;
  accent: string;
  achievements: string[];
  stack: string[];
}

export const journeyData: JourneyItem[] = [
  {
    chapter: "01",

    year: "2026",

    company: "Freelance Developer",

    role: "Full Stack Developer",

    duration: "Jan 2026 — Present",

    summary:
        "Building modern web products and AI powered experiences.",

    accent: "#C9A86A",

    achievements: [
      "Delivered client projects end to end",
      "Built AI powered web applications",
      "Led architecture & deployment",
      "Created scalable full stack solutions",
    ],

    stack: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "Framer Motion",
    ],
  },

  {
    chapter: "02",

    year: "2024",

    company: "FutureNixMedia",

    role: "Web Developer Intern",

    duration: "Dec 2024 — Feb 2025",

    summary:
         "Developed responsive interfaces for client projects.",

    accent: "#8B5CF6",

    achievements: [
      "Built responsive interfaces",
      "Created reusable components",
      "Worked on client projects",
      "Improved frontend workflows",
    ],

    stack: [
      "React",
      "Next.js",
      "JavaScript",
      "WordPress",
    ],
  },

  {
    chapter: "03",

    year: "2022",

    company: "A-Z IT Solutions",

    role: "Hardware Technician Intern",

    duration: "Jul 2022 — Sep 2022",

    summary:
  "Started with hardware systems and technical troubleshooting.",
    accent: "#3B82F6",

    achievements: [
      "Diagnosed hardware issues",
      "Performed system maintenance",
      "Built troubleshooting skills",
      "Learned computer fundamentals",
    ],

    stack: [
      "Diagnostics",
      "Networking",
      "Technical Support",
      "System Assembly",
    ],
  },
];