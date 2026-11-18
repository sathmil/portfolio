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
          {post.body.map((paragraph, i) => (
            <p key={`${i}-${paragraph}`} className={i === 0 ? "dropcap" : undefined}>
              {paragraph}
            </p>
          ))}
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
