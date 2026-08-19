import triedAndToldPreview from "@/assets/tried-and-told-preview.jpg";
import somnivorePreview from "@/assets/somnivore-preview.jpg";
import stackdPreview from "@/assets/stackd-preview.jpg";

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
};

export const projects: Project[] = [
  {
    slug: "tried-and-told",
    title: "tried & told",
    description: "Search engine for first-person beauty reviews.",
    stack: ["go", "python", "information retrieval"],
    year: "2026",
    status: "in progress",
    preview: triedAndToldPreview,
    previewAlt: "Minimal search results interface for first-person beauty reviews",
  },
  {
    slug: "somnivore",
    title: "when a sleep-scoring classifier fails silently",
    description: "Validating automated REM detection under pharmacological challenge.",
    stack: ["python", "edf+", "mixed-effects models"],
    year: "2025 — 2026",
    status: "in progress",
    preview: somnivorePreview,
    previewAlt: "Line plot of classifier accuracy declining sharply at the highest dose",
  },
  {
    slug: "stackd",
    title: "stackd",
    description: "Rating and discovery platform for health products.",
    stack: ["react", "typescript", "supabase"],
    year: "2025",
    status: "experiment",
    preview: stackdPreview,
    previewAlt: "Minimal product catalog interface listing health products and ratings",
  },
];

export const experience = [
  {
    org: "conscisys",
    role: "software engineering intern",
    period: "2026 — present",
    notes: [
      "Engineering work on an AI-assisted judicial research platform.",
      "Added deduplication logic to a court case-metadata ingestion pipeline, preventing duplicate activity records from being embedded and stored.",
      "Migrated a 12-endpoint distributed case-integration service from SOAP/XML to REST/JSON for county court-record integrations.",
    ],
  },
];
