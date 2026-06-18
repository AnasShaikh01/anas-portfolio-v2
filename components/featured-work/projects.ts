export type Project = {
  id: string;
  number: string;

  title: string;
  subtitle: string;
  description: string;

  overview: string;

  highlights: string[];

  technologies: string[];

  github?: string;
  demo?: string;
  paper?: string;
};

export const projects: Project[] = [
  {
    id: "general-ai-agent",

    number: "01",

    title: "General AI Agent",

    subtitle: "Autonomous Multi-Agent AI System",

    description:
      "An intelligent multi agent system that combines memory, retrieval, planning, reasoning, and specialized agents to execute complex tasks autonomously.",

    overview:
      "Inspired by modern autonomous AI systems, this project goes beyond traditional chatbots by orchestrating multiple agents capable of research, coding, document understanding, and reasoning. The system leverages LangGraph for workflow orchestration, RAG pipelines for contextual retrieval, memory for persistent interactions, and reflection loops for improving response quality.",

    highlights: [
      "LangGraph powered multi-agent orchestration",
      "Retrieval Augmented Generation (RAG)",
      "Persistent memory and contextual recall",
      "Dedicated Coding Agent and Research Agent",
      "Reflection and verification workflow",
      "Tool calling and autonomous task execution",
    ],

    technologies: [
      "React",
      "Flask",
      "LangGraph",
      "ChromaDB",
      "Groq",
      "Python",
      "RAG",
      "BGE Embeddings",
    ],

    // github: "#",
    paper: "https://docs.google.com/document/d/1pbAKwaBaEBcFFz76kPureyoqlxd6TkfLwVL7AqMCHNE/edit?usp=sharing",
  },

  {
    id: "noor-mobiles",

    number: "02",

    title: "Noor Mobiles",

    subtitle: "Smartphone Resale Platform",

    description:
      "A modern resale platform designed to streamline smartphone evaluation, pricing, listing, and resale workflows through a clean and responsive experience.",

    overview:
      "Noor Mobiles enables users to evaluate devices, estimate resale value, and manage listings through an intuitive platform. The application focuses on reliability, performance, and seamless user experience while leveraging Supabase for backend services and secure authentication.",

    highlights: [
      "Structured device evaluation workflow",
      "Price estimation process",
      "Secure authentication system",
      "Supabase backend integration",
      "Responsive and mobile friendly experience",
      "Optimized listing and resale journey",
    ],

    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "Authentication",
    ],

    github: "https://github.com/AnasShaikh01/noormobiles",
    demo: "https://noormobiles.vercel.app/",
  },

  {
    id: "ats-resume-analyzer",

    number: "03",

    title: "ATS Resume Analyzer",

    subtitle: "AI Resume Intelligence Platform",

    description:
      "An AI-powered platform that evaluates resumes against job descriptions using ATS analysis, semantic similarity, skill extraction, and recruiter-style feedback.",

    overview:
      "The platform analyzes resumes through a multi stage pipeline that combines ATS compliance checks, NLP based skill extraction, semantic matching using MPNet embeddings, and AI generated recruiter feedback. Users receive actionable recommendations, skill gap analysis, and detailed improvement suggestions through an interactive report.",

    highlights: [
      "ATS compliance analysis",
      "Resume and job description matching",
      "MPNet semantic similarity scoring",
      "Skill gap identification",
      "Recruiter style AI feedback",
      "Exportable PDF reports",
    ],

    technologies: [
      "Python",
      "Flask",
      "Groq",
      "MPNet",
      "NLP",
      "Machine Learning",
    ],

    github: "https://github.com/AnasShaikh01/ai-resume-analyzer",
    // demo: "#",
  },
];