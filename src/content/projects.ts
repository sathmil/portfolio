import triedAndToldPreview from "@/assets/tried-and-told-diagram.svg";
import somnivorePreview from "@/assets/somnivore-rem-accuracy.svg";
import stackdPreview from "@/assets/stackd-diagram.svg";

export type Project = {
  slug: string;
  title: string;
  description: string;
  stack: string[];
  year: string;
  preview: string;
  previewAlt: string;
  previewWidth: number;
  previewHeight: number;
};

export const projects: Project[] = [
  {
    slug: "tried-and-told",
    title: "tried & told",
    description:
      "a vertical search engine for first-person product reviews: BM25 keyword ranking fused with semantic retrieval, over 835 reviews crawled from 45 sites.",
    stack: ["go", "python", "information retrieval"],
    year: "2026",
    preview: triedAndToldPreview,
    previewAlt:
      "Minimal architecture diagram: crawler and parsing feed an inverted index and embeddings, fused via reciprocal rank fusion",
    previewWidth: 720,
    previewHeight: 460,
  },
  {
    slug: "somnivore",
    title: "when a sleep-scoring classifier fails silently",
    description:
      "Found a sleep classifier's REM detection collapsing 32 points under drug challenge — raw automated scores would have reversed the study's conclusion.",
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
      "a launched health product-rating platform (getstackd.app), with an OpenAI-powered ingredient-analysis pipeline scoring 432 product variants across 24 brands.",
    stack: ["react", "typescript", "supabase", "openai api"],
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
    role: "cs106b section leader",
    period: "september 2026 — present",
    notes: [
      "Teaches data structures and programming methodology to weekly sections of around 20 students.",
      "Explains complex technical concepts in 1:1 sessions and provides debugging support to 500+ students with varying technical backgrounds.",
    ],
  },
  {
    org: "conscisys",
    role: "software engineering intern",
    period: "april 2026 — september 2026",
    notes: [
      "Built a crawler for the Illinois Compiled Statutes, processing 14,249 government web pages into a structured corpus of 2,798 acts and 47,242 statute sections for an AI-assisted judicial assistant.",
      "Added deduplication to a court case-metadata ingestion pipeline, eliminating repeated CMS activity records before embedding and indexing in Qdrant.",
      "Migrated a 12-endpoint distributed case-integration service from SOAP/XML to REST/JSON in Java/Spring Boot, keeping backward compatibility for DuPage County court-record clients.",
    ],
  },
];
