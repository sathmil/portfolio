export type WritingCategory = "essays" | "technical" | "research" | "notes";

export type Post = {
  slug: string;
  title: string;
  description?: string;
  category: WritingCategory;
  date: string; // display date
  /** Paragraphs of the piece, kept verbatim. */
  body: string[];
};

/**
 * Add a new piece by appending an entry here. Nothing else needs to change:
 * the archive, the filters and /writing/[slug] all read from this list.
 */
export const posts: Post[] = [];

export const categories: Array<"all" | WritingCategory> = [
  "all",
  "essays",
  "technical",
  "research",
  "notes",
];
