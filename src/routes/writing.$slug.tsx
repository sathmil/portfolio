import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Page } from "@/components/Page";
import { posts } from "@/content/writing";

export const Route = createFileRoute("/writing/$slug")({
  loader: ({ params }) => {
    const post = posts.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "not found — sathmi liyanage" }, { name: "robots", content: "noindex" }],
      };
    }
    const { post } = loaderData;
    const description = post.description ?? `${post.category} · ${post.date}`;
    return {
      meta: [
        { title: `${post.title} — sathmi liyanage` },
        { name: "description", content: description },
        { property: "og:title", content: post.title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
      ],
    };
  },
  component: PostPage,
});

type Block =
  | { kind: "paragraph"; text: string }
  | { kind: "heading"; text: string }
  | { kind: "list"; items: string[] };

/** "## " lines become subheadings; consecutive "- " lines become one list. */
function groupBlocks(body: string[]): Block[] {
  const blocks: Block[] = [];
  for (const line of body) {
    if (line.startsWith("## ")) {
      blocks.push({ kind: "heading", text: line.slice(3) });
    } else if (line.startsWith("- ")) {
      const last = blocks[blocks.length - 1];
      if (last?.kind === "list") last.items.push(line.slice(2));
      else blocks.push({ kind: "list", items: [line.slice(2)] });
    } else {
      blocks.push({ kind: "paragraph", text: line });
    }
  }
  return blocks;
}

/** Site-relative links stay in the tab; external ones open a new tab. */
function TextLink({ label, href }: { label: string; href: string }) {
  return href.startsWith("/") ? (
    <a className="link" href={href}>
      {label}
    </a>
  ) : (
    <a className="link" href={href} target="_blank" rel="noreferrer">
      {label}
    </a>
  );
}

/** Renders **bold**, *italic* and [links](url); everything else is plain text. */
function Inline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={i} className="font-semibold">
            {part.slice(2, -2)}
          </strong>
        ) : part.startsWith("*") && part.endsWith("*") && part.length > 2 ? (
          <em key={i}>{part.slice(1, -1)}</em>
        ) : part.startsWith("[") && part.endsWith(")") ? (
          <TextLink
            key={i}
            label={part.slice(1, part.indexOf("]("))}
            href={part.slice(part.indexOf("](") + 2, -1)}
          />
        ) : (
          part
        ),
      )}
    </>
  );
}

function PostPage() {
  const { post } = Route.useLoaderData();

  return (
    <Page>
      <article className="mx-auto max-w-2xl">
        <header className="rise text-center">
          <Link to="/writing" className="kicker">
            {post.category}
          </Link>
          <h1 className="display mt-6 text-4xl sm:text-6xl">{post.title}</h1>
          <p className="meta mt-6">{post.date}</p>
          <div className="mx-auto mt-10 w-16 border-t-2 border-accent" />
        </header>
        <div className="mt-12 space-y-6 text-[1.125rem] leading-8">
          {groupBlocks(post.body).map((block, i) =>
            block.kind === "heading" ? (
              <h2 key={i} className="!mt-12 text-2xl sm:text-3xl">
                <Inline text={block.text} />
              </h2>
            ) : block.kind === "list" ? (
              <ul key={i} className="list-disc space-y-3 pl-6 marker:text-accent">
                {block.items.map((item) => (
                  <li key={item}>
                    <Inline text={item} />
                  </li>
                ))}
              </ul>
            ) : (
              <p key={i} className={i === 0 ? "dropcap" : undefined}>
                <Inline text={block.text} />
              </p>
            ),
          )}
        </div>
        <p className="mt-16 border-t pt-6 text-center">
          <Link
            to="/writing"
            className="font-sans text-[0.72rem] font-bold tracking-[0.16em] text-accent uppercase hover:underline"
          >
            ← more writing
          </Link>
        </p>
      </article>
    </Page>
  );
}
