import { createFileRoute, Link } from "@tanstack/react-router";
import { nav, site } from "@/content/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "sathmi liyanage — computer science @ stanford" },
      {
        name: "description",
        content:
          "Sathmi Liyanage — computer science at Stanford. Exploring the intersection of AI, medicine, and policy.",
      },
      { property: "og:title", content: "sathmi liyanage" },
      {
        property: "og:description",
        content:
          "computer science @ stanford. exploring the intersection of ai, medicine, and policy.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="flex min-h-screen items-center px-6">
      <div className="mx-auto w-full max-w-3xl">
        <h1 className="text-2xl lowercase">{site.name}</h1>
        <p className="measure mt-3 text-muted-foreground">{site.identity}</p>
        <nav aria-label="primary" className="mt-16">
          <ul className="flex flex-wrap items-baseline gap-x-4 gap-y-2 lowercase">
            {nav.map((item, i) => (
              <li key={item.to} className="flex items-baseline gap-4">
                <Link to={item.to} className="link">
                  {item.label}
                </Link>
                {i < nav.length - 1 ? (
                  <span aria-hidden className="text-faint">
                    ·
                  </span>
                ) : null}
              </li>
            ))}
            <li className="flex items-baseline gap-4">
              <span aria-hidden className="text-faint">
                ·
              </span>
              <a className="link" href={site.resumeUrl} target="_blank" rel="noreferrer">
                résumé ↗
              </a>
            </li>
            <li className="flex items-baseline gap-4">
              <span aria-hidden className="text-faint">
                ·
              </span>
              <a className="link" href={site.links.github} target="_blank" rel="noreferrer">
                github ↗
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </main>
  );
}
