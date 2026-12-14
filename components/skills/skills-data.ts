export interface SkillGroup {
  label: string;
  items: readonly string[];
}

export interface UsedInProject {
  name: string;
  slug?: string;
}

export interface SkillPillar {
  id: string;
  number: string;
  title: string;
  description: string;
  groups: readonly SkillGroup[];
  usedIn: readonly UsedInProject[];
}

export const SKILL_PILLARS: readonly SkillPillar[] = [
  {
    id: "ai-agentic-systems",
    number: "01",
    title: "AI & Agentic Systems",
    description:
      "Building AI systems with structured reasoning workflows, retrieval and evaluation.",
    groups: [
      {
        label: "Agent Orchestration",
        items: ["LangGraph", "LangChain"],
      },
      {
        label: "LLM Integration",
        items: ["Groq", "Cerebras"],
      },
      {
        label: "Retrieval & Embeddings",
        items: ["RAG", "Sentence Transformers", "ChromaDB", "FAISS"],
      },
      {
        label: "NLP & Machine Learning",
        items: ["spaCy", "scikit-learn", "PyTorch"],
      },
      {
        label: "Speech Processing",
        items: ["Whisper", "Silero VAD"],
      },
    ],
    usedIn: [
      { name: "General AI Agent", slug: "general-ai-agent" },
      { name: "SupportIQ" },
      { name: "AI Resume Analyzer", slug: "ai-resume-analyzer" },
      { name: "Medical Live Transcription" },
    ],
  },
  {
    id: "software-backend-engineering",
    number: "02",
    title: "Software & Backend Engineering",
    description:
      "Designing backend services, application workflows and data-driven systems.",
    groups: [
      {
        label: "Languages",
        items: ["Python", "JavaScript", "SQL"],
      },
      {
        label: "Backend",
        items: ["FastAPI", "Flask"],
      },
      {
        label: "Communication",
        items: ["REST APIs", "WebSockets"],
      },
      {
        label: "Databases",
        items: ["PostgreSQL", "MongoDB", "MySQL"],
      },
      {
        label: "Data Processing",
        items: ["Pandas", "NumPy"],
      },
    ],
    usedIn: [
      { name: "Medical Live Transcription" },
      { name: "AI Interview Simulator" },
      { name: "General AI Agent", slug: "general-ai-agent" },
    ],
  },
  {
    id: "full-stack-development",
    number: "03",
    title: "Full Stack Development",
    description:
      "Building complete applications from user interfaces to backend integration.",
    groups: [
      {
        label: "Frontend",
        items: ["React", "Next.js"],
      },
      {
        label: "Mobile",
        items: ["React Native"],
      },
      {
        label: "Styling",
        items: ["Tailwind CSS", "CSS"],
      },
      {
        label: "Backend Services",
        items: ["Supabase"],
      },
      {
        label: "Development & Deployment",
        items: ["Git", "GitHub", "Vercel"],
      },
    ],
    usedIn: [
      { name: "Noor Mobiles", slug: "noor-mobiles" },
      { name: "Balwa Car Cool" },
      { name: "AI Resume Analyzer", slug: "ai-resume-analyzer" },
    ],
  },
] as const;