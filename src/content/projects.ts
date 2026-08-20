import triedAndToldPreview from "@/assets/tried-and-told-diagram.svg";
import somnivorePreview from "@/assets/somnivore-rem-accuracy.svg";
import stackdPreview from "@/assets/stackd-diagram.svg";

export type ProjectStatus = "shipped" | "in progress" | "experiment" | "archived";

export type Project = {
  slug: string;
  title: string;
  description: string;
  stack: string[];
  year: string;
  status: ProjectStatus;
  preview: string;
  previewAlt: string;
  previewWidth: number;
  previewHeight: number;
};

export const projects: Project[] = [
  {
    slug: "tried-and-told",
    title: "tried & told",
    description: "a vertical search engine for first-person makeup and skincare reviews.",
    stack: ["go", "python", "information retrieval"],
    year: "2026",
    status: "in progress",
    preview: triedAndToldPreview,
    previewAlt:
      "Minimal architecture diagram: crawler and parsing feed an inverted index and embeddings, fused via reciprocal rank fusion",
    previewWidth: 720,
    previewHeight: 460,
  },
  {
    slug: "somnivore",
    title: "when a sleep-scoring classifier fails silently",
    description: "Validating automated REM detection under pharmacological challenge.",
    stack: ["python", "edf+", "mixed-effects models"],
    year: "2026",
    status: "in progress",
    preview: somnivorePreview,
    previewAlt:
      "Dumbbell chart of REM detection accuracy before and after injection by dose, showing a sharp collapse at 5ng",
    previewWidth: 970,
    previewHeight: 620,
  },
  {
    slug: "stackd",
    title: "stackd",
    description: "a structured rating and discovery platform for health products.",
    stack: ["react", "typescript", "supabase", "postgresql"],
    year: "2026",
    status: "experiment",
    preview: stackdPreview,
    previewAlt: "Minimal data model diagram: brand, product, variant, rating, and shareable list",
    previewWidth: 720,
    previewHeight: 460,
  },
];

export const experience = [
  {
    org: "conscisys",
    role: "software engineering intern",
    period: "april 2026 — present",
    notes: [
      "Engineering work on an AI-assisted judicial research platform for court and case-record systems.",
      "Added deduplication logic to a court case-metadata ingestion pipeline, removing duplicate activity records repeated across CMS API results before embedding and storage in Qdrant.",
      "Migrated a 12-endpoint distributed case-integration service from SOAP/XML to REST/JSON, simplifying client-side integration for DuPage County court-record systems.",
    ],
  },
];
