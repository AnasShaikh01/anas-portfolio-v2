import { LINKS } from "@/components/constants/links";

export type ProjectVariant = "agent" | "resume-ai" | "dashboard";

export type ProjectTheme = {
  glow: string;
  accent: string;
};

export type ProjectNarrative = {
  problem: string;
  architectureFlow: string[];
  challenges: string;
  scoreBreakdown?: string[];
};

export type Project = {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  overview: string;
  narrative: ProjectNarrative;
  highlights: string[];
  technologies: string[];
  variant: ProjectVariant;
  theme: ProjectTheme;
  github?: string;
  demo?: string;
  paper?: string;
};

// The unified core theme
const GLOBAL_THEME: ProjectTheme = {
  glow: "rgba(201,168,106,0.15)",
  accent: "#C9A86A",
};

export const projects: Project[] = [
  {
    id: "general-ai-agent",
    number: "01",
    title: "General AI Agent",
    subtitle: "Autonomous Multi-Agent System",
    description: "An autonomous multi-agent orchestrator built with LangGraph, featuring Chroma RAG, reflection loops, and sandboxed coding & research sub-agents.",
    overview: "Inspired by Manus AI, this platform orchestrates complex, multi step goals via a LangGraph state machine. It queries memory via Chroma DB (BGE embeddings), routes tasks to specialized Coding or Research agents, and runs a Verifier node with reflection loops for guaranteed quality.",
    narrative: {
      problem: "Traditional chatbots lack state persistence, sandboxed execution, and self-correction. They fail when executing multi step goals that require dynamic tool calling, code debugging, or multi source web research.",
      architectureFlow: [
        "User Query",
        "RAG & Chroma Memory",
        "Planner Node",
        "Sub-Agents (Code / Research)",
        "Verifier & Reflection Loop",
        "Final Memory Store"
      ],
      challenges: "Preventing infinite reflection loops when tool execution fails. Implemented a deterministic state-depth counter in LangGraph with a fallback verification node to guarantee execution termination.",
    },
    highlights: [
      "LangGraph orchestrator with Verifier & reflection loop",
      "Chroma Vector DB + BGE embeddings RAG pipeline",
      "Sandboxed Coding Agent (Generate, execute, debug, deploy)",
      "Research Agent with multi-step web search & structured reporting",
    ],
    technologies: ["LangGraph", "Python", "Flask", "React", "ChromaDB", "BGE Embeddings"],
    variant: "agent",
    theme: GLOBAL_THEME,
    github: `${LINKS.github}/general-ai-agent`, 
    demo: "https://agent-demo.com", 
    paper: LINKS.researchPaper,     
  },
  {
    id: "ats-resume-analyzer",
    number: "02",
    title: "ATS Resume Analyzer",
    subtitle: "AI Resume & Job Intelligence Platform",
    description: "A multi stage AI platform combining SpaCy entity extraction, MPNet embeddings, a 4 tier ATS score engine, and LLM learning feedback.",
    overview: "Evaluates resumes against job descriptions through SpaCy PhraseMatcher skill extraction, MPNet semantic embeddings, adaptive threshold matching, a 4 score ATS engine, and structured LLM recruiter feedback.",
    narrative: {
      problem: "Legacy ATS platforms rely on exact regex keyword matching, ignoring semantic intent and penalizing strong candidates using alternate skill phrasing.",
      architectureFlow: [
        "Resume & JD Upload",
        "SpaCy PhraseMatcher",
        "MPNet Cosine Embedding",
        "4-Score ATS Engine",
        "LLM Feedback & Suggestions"
      ],
      scoreBreakdown: [
        "Semantic Similarity (MPNet Embeddings)",
        "Requirements Score (Matched ÷ JD Skills)",
        "Keyword Score (Extracted Matches)",
        "Context Score (Section-Weighted Analysis)"
      ],
      challenges: "Overlapping skill extraction and non-standard PDF formats. Solved using SpaCy filter_spans(), alias canonical normalization, and adaptive thresholds for compound technical skills.",
    },
    highlights: [
      "SpaCy PhraseMatcher with filter_spans() & canonical alias normalization",
      "all-mpnet-base-v2 semantic embeddings & 1-to-1 global matching",
      "4 Tier ATS Engine (Semantic, Requirements, Keyword, Context)",
      "LLM-generated skill gap learning suggestions & recruiter feedback",
    ],
    technologies: ["Python", "Flask", "SpaCy", "MPNet", "React", "Tailwind CSS"],
    variant: "resume-ai",
    theme: GLOBAL_THEME,
    github: `${LINKS.github}/ats-resume-analyzer`,
    demo: "https://resume-ai-demo.com",
  },
  {
    id: "noor-mobiles",
    number: "03",
    title: "Noor Mobiles",
    subtitle: "Smartphone Resale Platform",
    description: "A modern resale platform designed to streamline smartphone evaluation, real time pricing, inventory management, and resale workflows.",
    overview: "Noor Mobiles enables users to evaluate devices, estimate live resale value based on condition and storage, and manage listings through a sleek Supabase backed platform.",
    narrative: {
      problem: "The second hand smartphone market suffers from price opacity. Sellers lack fair market appraisal tools and buyers lack confidence in device grading.",
      architectureFlow: [
        "Device Selection",
        "Condition & Storage Grade",
        "Supabase Valuation Engine",
        "Live Market Appraisal",
        "Inventory Listing"
      ],
      challenges: "Designing a real time depreciation matrix that dynamically calculates cosmetic defect deductions against base market prices.",
    },
    highlights: [
      "Structured device evaluation workflow",
      "Real-time price estimation matrix",
      "Secure authentication & storage",
      "Supabase backend integration",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
    variant: "dashboard",
    theme: GLOBAL_THEME,
    github: `${LINKS.github}/noor-mobiles`,
    demo: "https://noormobiles.com",
  },
];