import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Page } from "@/components/Page";
import { categories, posts } from "@/content/writing";

export const Route = createFileRoute("/writing/")({
  head: () => ({
    meta: [
      { title: "writing — sathmi liyanage" },
      {
        name: "description",
        content: "Essays, technical notes, and research writing by Sathmi Liyanage.",
      },
      { property: "og:title", content: "writing — sathmi liyanage" },
      { property: "og:description", content: "Essays, technical notes, and research writing." },
    ],
  }),
  component: WritingPage,
});

function WritingPage() {
  const [filter, setFilter] = useState<(typeof categories)[number]>("all");
  const visible = filter === "all" ? posts : posts.filter((p) => p.category === filter);

  return (
    <Page title="writing" deck="Essays, poems, and notes — mostly about people, places, and what they leave out.">
      <div className="mb-12 flex flex-wrap gap-x-5 gap-y-2 border-y py-3 font-sans text-[0.72rem] font-medium tracking-[0.16em] uppercase">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setFilter(category)}
            aria-pressed={filter === category}
            className={`transition-colors hover:text-accent ${filter === category ? "text-accent" : "text-faint"}`}
          >
            {category}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="text-muted-foreground">Nothing here yet.</p>
      ) : (
        <ul>
          {visible.map((post) => (
            <li key={post.slug} className="border-t border-foreground/80 py-7">
              <Link
                to="/writing/$slug"
                params={{ slug: post.slug }}
                className="font-display text-2xl transition-colors hover:text-accent sm:text-3xl"
              >
                {post.title}
              </Link>
              {post.description ? (
                <p className="measure mt-1 text-muted-foreground">{post.description}</p>
              ) : null}
              <p className="meta mt-3">
                {post.category} · {post.date}
              </p>
            </li>
          ))}
        </ul>
      )}
    </Page>
  );
}
