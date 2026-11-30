import somnivorePreview from "@/assets/somnivore-rem-accuracy.svg";
import stackdPreview from "@/assets/stackd-diagram.svg";

export type Project = {
  slug: string;
  title: string;
  description: string;
  stack: string[];
  year: string;
  /** false when there is no case-study page yet (the entry is shown but not linked) */
  hasCaseStudy?: boolean;
  preview?: string;
  previewAlt?: string;
  previewWidth?: number;
  previewHeight?: number;
};

export const projects: Project[] = [
  {
    slug: "llm-tutoring-feedback",
    title: "llm tutoring feedback evaluation",
    description:
      "A rubric for tutoring feedback on buggy code, comparing LLM-judge scores against human grading to find where automated evaluation diverges from expert judgment.",
    stack: ["python", "llm evaluation"],
    year: "2026 · in progress",
    hasCaseStudy: false,
  },
  {
    slug: "somnivore",
    title: "when a sleep-scoring classifier fails silently",
    description:
      "93.7% agreement hid a 32-point REM collapse under drug challenge. Trust the headline number and the study's conclusion reverses.",
    stack: ["python", "edf+", "mixed-effects models"],
    year: "2026",
    preview: somnivorePreview,
    previewAlt:
      "Dumbbell chart of REM detection accuracy before and after injection by dose, showing a sharp collapse at 5ng",
    previewWidth: 970,
    previewHeight: 620,
  },
  {
    slug: "stackd",
    title: "stackd",
    description:
      "an experimental product-rating platform (getstackd.app) that reads the ingredient label so you don't have to: an OpenAI-powered pipeline scoring 432 product variants across 24 brands.",
    stack: ["react", "javascript", "supabase", "openai api"],
    year: "2026",
    preview: stackdPreview,
    previewAlt: "Minimal data model diagram: brand, product, variant, rating, and shareable list",
    previewWidth: 720,
    previewHeight: 460,
  },
];

export const experience = [
  {
    org: "stanford computer science",
    role: "cs106 section leader",
    period: "september 2026 — present",
    notes: [
      "Teaches weekly sections of around 20 students in CS106, a 500+ student introductory programming course.",
      "Provides 1:1 debugging support and explains technical concepts to students with varying backgrounds.",
    ],
  },
  {
    org: "conscisys",
    role: "software engineering intern",
    period: "april 2026 — september 2026",
    notes: [
      "Built a crawler for the Illinois Compiled Statutes, processing 14,249 government web pages into a structured corpus of 2,798 acts and 47,242 statute sections for an AI-assisted judicial research product.",
      "Added deduplication to a court case-metadata ingestion pipeline, eliminating repeated CMS activity records before embedding and indexing in Qdrant.",
      "Migrated a 12-endpoint distributed case-integration service from SOAP/XML to REST/JSON in Java/Spring Boot, keeping backward compatibility for DuPage County court-record clients.",
    ],
  },
];
