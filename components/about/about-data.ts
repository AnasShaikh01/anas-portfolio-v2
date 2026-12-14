export interface DatasheetItem {
  id: string;
  label: string;
  value: string;
}

export interface WorkPrinciple {
  number: string;
  title: string;
  description: string;
}

export const DATASHEET_ITEMS: readonly DatasheetItem[] = [
  {
    id: "role",
    label: "Role",
    value: "AI & Full Stack Engineer",
  },
  {
    id: "origin",
    label: "Origin",
    value: "Mumbai, India",
  },
  {
    id: "languages",
    label: "Languages",
    value: "Python, JavaScript, SQL",
  },
  {
    id: "building",
    label: "Building",
    value: "AI agents, RAG systems & applications",
  },
  {
    id: "learning",
    label: "Learning",
    value: "Backend engineering & cloud infrastructure",
  },
] as const;

export const ABOUT_STATEMENT = {
  lead: "I'm interested in building systems that work",
  emphasis: "beyond the interface.",
} as const;

export const ABOUT_PARAGRAPHS: readonly string[] = [
  "I'm a Computer Science Engineering graduate specializing in AI and Machine Learning, based in Mumbai. My work spans agentic systems, retrieval-augmented generation, backend development and full-stack applications.",
  "I'm particularly interested in understanding how different components of a system work together — from data processing and model integration to APIs, evaluation and deployment.",
] as const;

export const HOW_I_WORK: readonly WorkPrinciple[] = [
  {
    number: "01",
    title: "Understand the problem",
    description: "Establish requirements before choosing technologies.",
  },
  {
    number: "02",
    title: "Design the system",
    description: "Break complex problems into manageable components.",
  },
  {
    number: "03",
    title: "Build and evaluate",
    description: "Implement, test and measure actual behaviour.",
  },
  {
    number: "04",
    title: "Iterate and improve",
    description: "Identify limitations and improve through feedback.",
  },
] as const;