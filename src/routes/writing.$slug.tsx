import { createFileRoute, notFound } from "@tanstack/react-router";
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
      <article className="measure">
        <h1 className="text-2xl">{post.title}</h1>
        <p className="meta mt-3">
          {post.category} · {post.date}
        </p>
        <div className="mt-10 space-y-6 text-[1.075rem] leading-8">
          {post.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </article>
    </Page>
  );
}
