import { LINKS } from "@/components/constants/links";

export interface ProjectLinks {
  github: string;
  live?: string;
  paper?: string;
}

export interface ProjectMediaAsset {
  type: "image" | "video";
  src: string;
  alt: string;
  width: number;
  height: number;
  poster?: string;
  caption?: string;
  featured?: boolean;
}

export type ArchitectureDiagramId = "agent" | "supportiq" | "noor";

export interface ImplementationModule {
  number: string;
  title: string;
  explanation: string;
  technologies: readonly string[];
}

export interface EngineeringChallengeData {
  statement: string;
  challenge: string;
  investigation: string;
  decision: string;
  outcome: string;
  trace?: {
    label: string;
    lines: readonly string[];
  };
}

export interface EvaluationMetric {
  label: string;
  value: number;
  displayValue: string;
  target?: number;
  targetLabel?: string;
  metTarget?: boolean;
  note?: string;
}

export interface ProjectEvaluation {
  kind: "quantitative" | "qualitative";
  headerLabel: string;
  summary: string;
  metrics?: readonly EvaluationMetric[];
  datasetNote?: string;
  disclosures?: readonly string[];
  verifiedCapabilities?: readonly {
    area: string;
    detail: string;
  }[];
}

export interface ProjectCaseStudy {
  overview: string;
  problem: readonly string[];
  architectureId: ArchitectureDiagramId;
  architectureMeta: {
    figureNumber: string;
    title: string;
    caption: string;
    legend: readonly {
      label: string;
      style: "solid" | "dashed" | "accent";
    }[];
  };
  implementationModules: readonly ImplementationModule[];
  engineeringChallenge: EngineeringChallengeData;
  evaluation: ProjectEvaluation;
  limitations: readonly string[];
  media?: {
    hero?: ProjectMediaAsset;
    gallery: readonly ProjectMediaAsset[];
  };
}

export interface FeaturedProject {
  slug: string;
  number: string;
  title: string;
  italicTitleWord?: string;
  category: string;
  status: string;
  year: string;
  role: string;
  description: string;
  capabilities: string;
  stack: readonly string[];
  highlights: readonly string[];
  links: ProjectLinks;
  caseStudy: ProjectCaseStudy;
}

export interface MoreProject {
  id: string;
  name: string;
  oneLiner: string;
  stack: readonly string[];
  category: string;
  year: string;
  url: string;
  highlights: readonly string[];
}

export const FEATURED_PROJECTS: readonly FeaturedProject[] = [
  {
    slug: "general-ai-agent",
    number: "01",
    title: "General AI Agent",
    italicTitleWord: "Agent",
    category: "Agentic Systems",
    status: "Prototype · Active",
    year: "2026",
    role: "Architecture, Orchestration & Backend",
    description:
      "Stateful task execution platform combining persistent vector memory, specialized coding and research workers, and retry bounded output verification.",
    capabilities: "Planning · Execution · Verification",
    stack: [
      "Python",
      "LangGraph",
      "Flask",
      "React",
      "ChromaDB",
      "BGE Embeddings",
    ],
    highlights: [
      "LangGraph state machine with Planner, Executor, and Verifier nodes",
      "ChromaDB vector memory indexed with BAAI/bge-small-en-v1.5",
      "Deterministic retry-depth guard terminating reflection loops",
    ],
    links: {
      github: `${LINKS.github}/ai-agent`,
      paper: LINKS.researchPaper,
    },
    caseStudy: {
      overview:
        "Inspired by Manus AI, this platform executes multi step goals through a stateful LangGraph workflow. A Planner decomposes incoming objectives using context retrieved from ChromaDB, an Executor dispatches sub-tasks to Coding and Research workers, and a Verifier validates results within strict retry limits.",
      problem: [
        "Single turn prompts fail on open ended software and research tasks that depend on intermediate tool outputs, iterative debugging, and cross step memory.",
        "Without explicit state boundaries and termination guards, multi agent loops either claim premature completion or cycle indefinitely when external tools fail.",
      ],
      architectureId: "agent",
      architectureMeta: {
        figureNumber: "FIG. 01",
        title: "Stateful Multi-Agent Orchestration & Verification Loop",
        caption:
          "Request ingestion, vector memory lookup, Planner decomposition, Executor routing across specialized workers, and Verifier termination control.",
        legend: [
          { label: "Primary execution path", style: "solid" },
          { label: "Conditional routing / memory", style: "dashed" },
          { label: "Bounded revision loop", style: "accent" },
        ],
      },
      implementationModules: [
        {
          number: "01",
          title: "Stateful Graph Orchestration",
          explanation:
            "Modeled task execution as an explicit LangGraph state schema tracking user objectives, plan steps, intermediate tool artifacts, verification outcomes, and per step retry counts.",
          technologies: ["Python", "LangGraph"],
        },
        {
          number: "02",
          title: "Persistent Context & Vector Memory",
          explanation:
            "Indexed prior task notes and reference files in ChromaDB using BAAI/bge-small-en-v1.5 embeddings so planning and research steps retrieve relevant workspace context before acting.",
          technologies: ["ChromaDB", "BGE Embeddings"],
        },
        {
          number: "03",
          title: "Specialized Worker Sub-Agents",
          explanation:
            "Separated code generation and execution from multi source synthesis by routing steps through an Executor node into dedicated Coding and Research workers.",
          technologies: ["Python", "Tool Calling"],
        },
        {
          number: "04",
          title: "Execution API & Live Inspection UI",
          explanation:
            "Exposed orchestration runs through a Flask API and React interface to inspect planner decisions, worker outputs, and verifier transitions step by step.",
          technologies: ["Flask", "React"],
        },
      ],
      engineeringChallenge: {
        statement:
          "Controlling execution and verification loops without stalling on unrecoverable tool errors.",
        challenge:
          "When the Verifier rejected an incomplete or failing tool output and routed execution back to the Planner, unrecoverable errors such as missing dependencies or malformed external responses triggered endless reflection cycles.",
        investigation:
          "Tracing multi step runs showed that treating every failed check identically caused the Planner to regenerate near identical steps while exhausting token budgets without advancing task state.",
        decision:
          "Added an explicit revision counter and structured failure state inside the LangGraph state object, capping reflection retries per step and routing exhausted steps to a safe exit node that surfaces partial artifacts and error traces.",
        outcome:
          "Execution graphs terminate deterministically within bounded step limits while preserving self correction for recoverable syntax or retrieval misses.",
        trace: {
          label: "Illustrative pseudocode — state transition guard",
          lines: [
            "state.attempt += 1",
            "if verification.passed: return 'complete'",
            "if state.attempt >= MAX_RETRIES: return 'safe_exit_with_trace'",
            "return 'revise_plan'",
          ],
        },
      },
      evaluation: {
        kind: "qualitative",
        headerLabel: "GENERAL AI AGENT / VERIFIED CAPABILITIES",
        summary:
          "Evaluated through end-to-end multi step task runs covering code generation, iterative debugging, and context-grounded synthesis rather than synthetic single prompt benchmarks.",
        verifiedCapabilities: [
          {
            area: "Multi-Step Decomposition",
            detail:
              "Decomposes composite prompts into ordered sub tasks and routes execution across specialized workers.",
          },
          {
            area: "Context-Grounded Retrieval",
            detail:
              "Retrieves relevant chunks from ChromaDB via BGE embeddings prior to planning and synthesis.",
          },
          {
            area: "Bounded Self-Correction",
            detail:
              "Verifier inspects outputs against task constraints and enforces deterministic retry caps.",
          },
          {
            area: "Observable Execution",
            detail:
              "Streams intermediate node states and tool outputs to the frontend for step level inspection.",
          },
        ],
      },
      limitations: [
        "End-to-end latency scales linearly with sequential planner, worker, and verifier transitions on complex objectives.",
        "Long horizon tasks remain sensitive to upstream LLM context limits when tool outputs are verbose.",
        "Lacks a standardized automated benchmark suite across heterogeneous tool environments.",
      ],
      media: {
        gallery: [],
      },
    },
  },
  {
    slug: "supportiq",
    number: "02",
    title: "SupportIQ",
    italicTitleWord: "SupportIQ",
    category: "RAG & Retrieval Systems",
    status: "In development · Generation evaluated",
    year: "2026",
    role: "Retrieval Pipeline, Grounded Generation & Evaluation",
    description:
      "Customer support question answering engine pairing dense and lexical search with cross encoder reranking, source verified responses, and automated quality checks.",
    capabilities: "Hybrid Search · Grounded Generation · Verification",
    stack: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "pgvector",
      "BGE Embeddings",
      "Cross-Encoder",
    ],
    highlights: [
      "Hybrid pgvector + full-text RRF search with cross encoder reranking",
      "90.62% faithfulness and 95.83% citation correctness on 48 dev queries",
      "Oracle evaluation isolating retrieval misses from generation errors",
    ],
    links: {
      github: `${LINKS.github}/supportiq`,
    },
    caseStudy: {
      overview:
        "SupportIQ is a customer support retrieval and answer generation pipeline built with Python, FastAPI, and PostgreSQL with pgvector. It fuses dense vector and lexical search via Reciprocal Rank Fusion, re-scores top passages with a cross encoder, and validates every generated claim against retrieved source IDs.",
      problem: [
        "Vector only retrieval frequently misses exact product codes, error strings, and policy identifiers, while unconstrained generation introduces unsupported claims and broken citations.",
        "When end-to-end accuracy plateaus, aggregate metrics alone obscure whether errors stem from missing retrieved documents or from how the generator synthesizes provided context.",
      ],
      architectureId: "supportiq",
      architectureMeta: {
        figureNumber: "FIG. 02",
        title: "Hybrid Retrieval, Grounded Generation & Validation Pipeline",
        caption:
          "Dense + lexical Reciprocal Rank Fusion, cross encoder reranking, budgeted context assembly, grounded generation, and post generation citation validation with corrective retry.",
        legend: [
          { label: "Primary retrieval & generation", style: "solid" },
          { label: "Validation & fallback path", style: "dashed" },
          { label: "Corrective retry loop", style: "accent" },
        ],
      },
      implementationModules: [
        {
          number: "01",
          title: "Hybrid Retrieval & Reranking",
          explanation:
            "Runs parallel pgvector cosine similarity (BGE embeddings) and PostgreSQL full text search, merges ranks via Reciprocal Rank Fusion (RRF), and re-scores top candidates with a cross encoder.",
          technologies: ["PostgreSQL", "pgvector", "BGE", "Cross-Encoder"],
        },
        {
          number: "02",
          title: "Context Assembly & Token Budgeting",
          explanation:
            "Deduplicates overlapping passages, assigns deterministic source identifiers ([S1], [S2], ...), and packs highest scoring evidence blocks within strict prompt token budgets.",
          technologies: ["Python", "Token Budgeting"],
        },
        {
          number: "03",
          title: "Grounded Structured Generation",
          explanation:
            "Constrains synthesis to retrieved evidence blocks with inline source citations and typed JSON output schemas served over FastAPI endpoints.",
          technologies: ["FastAPI", "Pydantic", "LLM Inference"],
        },
        {
          number: "04",
          title: "Answerability & Citation Validation",
          explanation:
            "Checks that every claim maps to a valid retrieved source ID, triggers a corrective retry on citation violations, and falls back to explicit abstention when evidence is missing.",
          technologies: ["Python", "Citation Validator"],
        },
        {
          number: "05",
          title: "Automated Evaluation Harness",
          explanation:
            "Scores faithfulness, semantic citation correctness, answer correctness, and hallucination rate alongside Oracle context runs that isolate retrieval recall from generator behavior.",
          technologies: ["Python", "Evaluation Harness"],
        },
      ],
      engineeringChallenge: {
        statement:
          "Isolating retrieval and generation failures through Oracle evaluation.",
        challenge:
          "During iterative tuning on the 48 query development set, end-to-end answer correctness plateaued making it unclear whether failures came from missing chunks or the generator misreading retrieved passages.",
        investigation:
          "Ran controlled Oracle evaluation passes by injecting gold ground-truth passages directly into the generator, bypassing retrieval to measure the generator's isolated ceiling under identical prompt constraints.",
        decision:
          "Used the Oracle vs. end-to-end delta to isolate prompt-level abstention and citation mapping gaps, establishing the Prompt v3.0 validation rules and drafting subsequent v3.1 prompt refinements.",
        outcome:
          "Separated retrieval recall diagnostics from generator faithfulness, achieving 90.62% faithfulness and 95.83% semantic citation correctness on Prompt v3.0.",
      },
      evaluation: {
        kind: "quantitative",
        headerLabel: "GENERATION EVALUATION / PROMPT V3.0",
        summary:
          "Measured across 48 development queries using Prompt v3.0, achieving 5 of 7 overall internal quality targets across faithfulness, citation accuracy, and hallucination control.",
        metrics: [
          {
            label: "Faithfulness",
            value: 90.62,
            displayValue: "90.62%",
            target: 90,
            targetLabel: "≥ 90%",
            metTarget: true,
          },
          {
            label: "Semantic citation correctness",
            value: 95.83,
            displayValue: "95.83%",
            target: 95,
            targetLabel: "≥ 95%",
            metTarget: true,
          },
          {
            label: "Answer correctness",
            value: 83.96,
            displayValue: "83.96%",
            target: 85,
            targetLabel: "≥ 85%",
            metTarget: false,
          },
          {
            label: "Hallucination rate",
            value: 4.17,
            displayValue: "4.17%",
            target: 5,
            targetLabel: "≤ 5%",
            metTarget: true,
          },
        ],
        datasetNote:
          "48 development queries · 5 of 7 overall quality targets achieved · 4 selected metrics shown",
        disclosures: [
          "Generation metrics above reflect Prompt v3.0 on the 48 query development split; retrieval and Oracle diagnostic runs are tracked separately.",
          "Draft Prompt v3.1 adjustments have not yet been evaluated across the 48 query set.",
          "Blind holdout evaluation remains pending prior to release benchmarking.",
        ],
      },
      limitations: [
        "Current scores reflect a 48-query development split; unseen holdout evaluation is still pending.",
        "Prompt v3.1 refinements require a full re-evaluation run before claiming gains or regressions over v3.0.",
        "Cross encoder reranking and corrective validation retries add latency on multi hop support queries.",
      ],
      media: {
        gallery: [],
      },
    },
  },
  {
    slug: "noor-mobiles",
    number: "03",
    title: "Noor Mobiles",
    italicTitleWord: "Mobiles",
    category: "Full Stack Development",
    status: "Production · Live",
    year: "2026",
    role: "Full Stack Architecture & Database Design",
    description:
      "Smartphone trade in and resale platform combining normalized hardware catalog lookup, structured condition grading, and deterministic quote persistence.",
    capabilities: "Catalog · Assessment · Valuation",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL"],
    highlights: [
      "Normalized brand, series, model, and storage variant hierarchy",
      "Rule based condition grading and real time depreciation engine",
      "Supabase authentication and PostgreSQL resale order tracking",
    ],
    links: {
      github: `${LINKS.github}/soldkar`,
      live: "https://www.soldkar.com/",
    },
    caseStudy: {
      overview:
        "Noor Mobiles is a smartphone resale and valuation web platform built with Next.js, TypeScript, and Supabase. Sellers select their exact hardware variant, complete a structured cosmetic and functional checklist, and receive an itemized quote backed by a relational PostgreSQL catalog.",
      problem: [
        "Used smartphone trade-in pricing is often opaque, leaving sellers unsure how storage capacity, display wear, battery health, or hardware defects change resale value.",
        "Maintaining pricing across hundreds of brand, series, model, and storage combinations without relational normalization creates duplicated price tables and inconsistent quotes.",
      ],
      architectureId: "noor",
      architectureMeta: {
        figureNumber: "FIG. 03",
        title: "Device Selection, Valuation & Persistence Architecture",
        caption:
          "Progressive catalog lookup, condition checklist grading, rule based price deduction calculation, and authenticated Supabase/PostgreSQL persistence.",
        legend: [
          { label: "User valuation flow", style: "solid" },
          { label: "Database & auth queries", style: "dashed" },
          { label: "Pricing deduction rules", style: "accent" },
        ],
      },
      implementationModules: [
        {
          number: "01",
          title: "Hierarchical Device Selection",
          explanation:
            "Built progressive selection steps across Brand, Series, Model, and Storage/RAM variants in Next.js App Router so sellers narrow down exact hardware configurations cleanly.",
          technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
        },
        {
          number: "02",
          title: "Condition Assessment Workflow",
          explanation:
            "Structured multi step diagnostic prompts capturing screen condition, body wear, battery health, and functional hardware checks into typed assessment state.",
          technologies: ["React", "TypeScript"],
        },
        {
          number: "03",
          title: "Rule-Based Valuation Engine",
          explanation:
            "Computes instant resale quotes by pairing variant base prices with reusable condition deduction rules rather than maintaining hard-coded per-model defect tables.",
          technologies: ["TypeScript", "PostgreSQL"],
        },
        {
          number: "04",
          title: "Authentication & Resale Persistence",
          explanation:
            "Integrated Supabase Auth and PostgreSQL tables with row-level security policies to store itemized quote breakdowns and customer resale requests.",
          technologies: ["Supabase", "PostgreSQL"],
        },
      ],
      engineeringChallenge: {
        statement:
          "Managing hierarchical device selection and condition-based valuation logic without duplicating pricing across variants.",
        challenge:
          "Each smartphone model spans multiple storage variants and dozens of possible cosmetic or functional defect combinations, making flat price matrices brittle to maintain.",
        investigation:
          "Analyzing catalog update workflows showed that base market values vary by specific storage variant, whereas defect deductions follow consistent rules across device tiers.",
        decision:
          "Normalized the PostgreSQL schema to separate Brand → Series → Model → Variant base valuations from reusable condition-deduction modifiers evaluated dynamically at quote time.",
        outcome:
          "Adding new models or adjusting condition deductions requires single-row catalog updates while keeping quote calculations deterministic across the storefront.",
      },
      evaluation: {
        kind: "qualitative",
        headerLabel: "NOOR MOBILES / IMPLEMENTED WORKFLOW",
        summary:
          "Validated across end-to-end mobile and desktop user flows from device lookup through quote generation and database persistence.",
        verifiedCapabilities: [
          {
            area: "Hierarchical Device Lookup",
            detail:
              "Filters brands, series, models, and storage variants cleanly without redundant page reloads.",
          },
          {
            area: "Deterministic Quote Calculation",
            detail:
              "Applies condition-grading deductions consistently against variant base valuations.",
          },
          {
            area: "Persistent Order Capture",
            detail:
              "Stores complete device configuration, condition answers, and final quote in Supabase PostgreSQL.",
          },
          {
            area: "Responsive Storefront",
            detail:
              "Mobile-first interface designed for quick on-device trade-in checks.",
          },
        ],
      },
      limitations: [
        "Base variant valuations currently require manual administrative updates rather than automated market-index feeds.",
        "Physical condition grading relies on self-reported seller inputs prior to in-person inspection.",
      ],
      media: {
        gallery: [],
      },
    },
  },
] as const;

export const MORE_PROJECTS: readonly MoreProject[] = [
  {
    id: "ai-resume-analyzer",
    name: "AI Resume Analyzer",
    oneLiner:
      "Semantic resume matching pipeline with spaCy extraction, MPNet embeddings, and four-tier ATS scoring.",
    stack: ["Python", "MPNet", "spaCy", "Flask"],
    category: "Applied AI / NLP",
    year: "2026",
    url: `${LINKS.github}/ai-resume-analyzer`,
    highlights: [
      "spaCy PhraseMatcher with canonical alias normalization",
      "all-mpnet-base-v2 semantic matching and 4-tier ATS scoring",
    ],
  },
  {
    id: "medical-live-transcription",
    name: "Medical Live Transcription",
    oneLiner:
      "Real-time WebSocket audio streaming pipeline converting clinical speech into structured notes.",
    stack: ["Python", "Whisper ASR", "VAD", "Groq"],
    category: "Speech & Clinical AI",
    year: "2026",
    url: `${LINKS.github}/medical-transcription`,
    highlights: [
      "Silero VAD audio chunking over low-latency WebSockets",
      "Whisper ASR paired with medical entity extraction",
    ],
  },
  {
    id: "ai-interview-simulator",
    name: "AI Interview Simulator",
    oneLiner:
      "Adaptive LLM technical interview platform with follow-up questioning and scoring.",
    stack: ["FastAPI", "Ollama", "Next.js", "TypeScript"],
    category: "Applied AI",
    year: "2026",
    url: `${LINKS.github}/ai-interview-simulator`,
    highlights: [
      "Multi-turn contextual follow-up prompt orchestration",
      "Rubric-based response scoring and final feedback report",
    ],
  },
  {
    id: "promise-extraction-system",
    name: "Promise Extraction System",
    oneLiner:
      "Bilingual Hindi-English commitment extraction across chats and call transcripts.",
    stack: ["Python", "Groq", "Ollama", "SQLite"],
    category: "NLP & Extraction",
    year: "2026",
    url: `${LINKS.github}/project-ora`,
    highlights: [
      "Hinglish and Devanagari commitment span detection",
      "Cross-source deduplication and deadline lifecycle tracking",
    ],
  },
  {
    id: "balwa-car-cool",
    name: "Balwa Car Cool",
    oneLiner:
      "Mobile application and operations system for automotive AC diagnostics and jobs.",
    stack: ["React Native", "TypeScript", "Supabase"],
    category: "Mobile Development",
    year: "2025",
    url: LINKS.github,
    highlights: [
      "Service job intake, diagnostics, and vehicle history",
      "Cross-platform mobile client backed by Supabase",
    ],
  },
] as const;

export function getFeaturedProjectBySlug(
  slug: string
): FeaturedProject | undefined {
  return FEATURED_PROJECTS.find((project) => project.slug === slug);
}

export function getNextFeaturedProject(slug: string): FeaturedProject {
  const currentIndex = FEATURED_PROJECTS.findIndex(
    (project) => project.slug === slug
  );
  if (currentIndex === -1) {
    return FEATURED_PROJECTS[0];
  }
  const nextIndex = (currentIndex + 1) % FEATURED_PROJECTS.length;
  return FEATURED_PROJECTS[nextIndex];
}