import { createFileRoute, Link } from "@tanstack/react-router";
import { nav, site } from "@/content/site";
import { projects } from "@/content/projects";
import { now, nowUpdated } from "@/content/now";
import { posts } from "@/content/writing";
import { WorkIndex } from "@/components/WorkIndex";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "sathmi liyanage — computer science @ stanford" },
      {
        name: "description",
        content:
          "Sathmi Liyanage — computer science at Stanford. Testing whether the automated systems people depend on actually work, from sleep-scoring classifiers to AI feedback on student code.",
      },
      { property: "og:title", content: "sathmi liyanage" },
      {
        property: "og:description",
        content:
          "computer science @ stanford. testing whether the automated systems people depend on actually work.",
      },
    ],
  }),
  component: Index,
});

const numbers = [
  { figure: "2.0M+", label: "sleep epochs validated against expert scoring" },
  { figure: "47,242", label: "statute sections structured for a judicial AI assistant" },
  { figure: "500+", label: "students supported as a CS106A section leader" },
  { figure: "50+", label: "first-person stories published through WHO WE ARE" },
];

const featured = projects.filter((p) => p.slug !== "somnivore");
const pullQuotePost = posts.find((p) => p.slug === "my-grandfathers-magic");

function Index() {
  return (
    <div className="min-h-screen">
      {/* ---------- masthead ---------- */}
      <header className="mx-auto w-full max-w-5xl px-6 pt-6">
        <div className="meta flex items-center justify-between border-b pb-3">
          <span>stanford, california</span>
          <span>issue · {nowUpdated}</span>
        </div>
        <h1
          className="rise display py-6 text-center text-[clamp(3rem,13vw,8.5rem)] lowercase sm:py-8"
          aria-label={site.name}
        >
          sathmi <span className="text-accent italic">liyanage</span>
        </h1>
        <div className="rule-double" />
        <nav aria-label="primary" className="border-b py-3">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-1 font-sans text-[0.72rem] font-medium tracking-[0.16em] text-muted-foreground uppercase">
            {nav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="transition-colors hover:text-accent">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                className="transition-colors hover:text-accent"
                href={site.resumeUrl}
                target="_blank"
                rel="noreferrer"
              >
                résumé ↗
              </a>
            </li>
            <li>
              <a
                className="transition-colors hover:text-accent"
                href={site.links.github}
                target="_blank"
                rel="noreferrer"
              >
                github ↗
              </a>
            </li>
          </ul>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-5xl px-6">
        {/* ---------- cover story ---------- */}
        <section className="grid gap-10 py-16 sm:grid-cols-[1fr_16rem] sm:gap-14 sm:py-24">
          <div className="rise" style={{ ["--rise-delay" as string]: "150ms" }}>
            <p className="kicker">computer science @ stanford</p>
            <p className="display mt-6 text-4xl sm:text-6xl">
              Testing whether the automated systems people depend on{" "}
              <span className="text-accent italic">actually work.</span>
            </p>
            <p className="measure mt-8 text-lg text-muted-foreground">
              {site.intro}
            </p>
            <div className="mt-10 flex flex-wrap gap-4 font-sans text-[0.72rem] font-bold tracking-[0.16em] uppercase">
              <Link
                to="/work"
                className="bg-foreground px-5 py-3 text-background transition-colors hover:bg-accent"
              >
                read the work →
              </Link>
              <Link
                to="/about"
                className="border border-foreground px-5 py-3 transition-colors hover:border-accent hover:text-accent"
              >
                about me
              </Link>
            </div>
          </div>
          <figure className="rise self-start" style={{ ["--rise-delay" as string]: "300ms" }}>
            <img
              src="/headshot.png"
              alt="Portrait of Sathmi Liyanage"
              width={800}
              height={800}
              className="w-40 border object-cover grayscale-[15%] sm:w-full"
            />
            <figcaption className="meta mt-3 border-t pt-2">
              sathmi liyanage · b.s. computer science, 2029
            </figcaption>
          </figure>
        </section>

        {/* ---------- by the numbers ---------- */}
        <Reveal as="section" className="mb-24">
          <h2 className="kicker mb-8">by the numbers</h2>
          <dl className="grid grid-cols-2 border-t border-foreground sm:grid-cols-4">
            {numbers.map((n, i) => (
              <div
                key={n.label}
                className={`py-6 pr-4 ${i % 2 ? "border-l pl-4" : ""} ${i === 2 ? "sm:border-l sm:pl-4" : ""} ${i > 0 ? "border-t sm:border-t-0" : ""} ${i === 1 ? "border-t-0" : ""}`}
              >
                <dt className="sr-only">{n.label}</dt>
                <dd>
                  <span className="display block text-4xl sm:text-5xl">{n.figure}</span>
                  <span className="mt-2 block text-sm text-muted-foreground">{n.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {/* ---------- feature: the key finding ---------- */}
        <Reveal as="section" className="mb-24 bg-paper px-6 py-12 sm:px-12 sm:py-16">
          <p className="kicker">feature · research</p>
          <div className="mt-8 grid gap-10 sm:grid-cols-[1fr_1.1fr] sm:items-center">
            <div>
              <p className="display text-[clamp(2.4rem,10vw,4.5rem)] whitespace-nowrap text-accent">
                77.9%
                <span className="mx-2 text-foreground">→</span>
                45.7%
              </p>
              <p className="meta mt-3">REM detection accuracy at 5 ng apamin</p>
              <h2 className="mt-8 text-3xl lowercase sm:text-4xl">
                when a sleep-scoring classifier fails silently
              </h2>
              <p className="measure mt-4 text-muted-foreground">
                A sleep-stage classifier at Stanford’s Heller Lab agreed with expert scorers 93.7% of
                the time across 2.0M+ epochs. By any benchmark, it worked. Then I broke the data
                apart by dose. At the highest one, REM detection fell 32 points, with REM misread as
                Wake. Report the headline number and the study’s conclusion flips.
              </p>
              <p className="measure mt-4 italic">
                The same question now drives my work on evaluating AI feedback in education.
              </p>
              <div className="mt-6 flex flex-wrap gap-5 font-sans text-[0.72rem] font-bold tracking-[0.16em] text-accent uppercase">
                <Link to="/work/$slug" params={{ slug: "somnivore" }} className="link">
                  read the case study →
                </Link>
                <a className="link" href="/somnivore-poster.pdf" target="_blank" rel="noreferrer">
                  view the poster ↗
                </a>
              </div>
            </div>
            <a
              href="/somnivore-poster.pdf"
              target="_blank"
              rel="noreferrer"
              className="group block overflow-hidden border bg-background shadow-[0_1px_0_var(--rule)]"
            >
              <img
                src="/somnivore-poster.jpg"
                alt="Research poster: When a Sleep-Scoring Classifier Fails Silently — validating automated REM detection under pharmacological challenge, Stanford BSURP"
                width={1600}
                height={1371}
                loading="lazy"
                className="w-full transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </a>
          </div>
          <p className="meta mt-6">
            presented at stanford biology summer undergraduate research program · with elsa
            pittaras & h. craig heller
          </p>
        </Reveal>

        {/* ---------- in this issue ---------- */}
        <Reveal as="section" className="mb-24">
          <div className="mb-2 flex items-baseline justify-between">
            <h2 className="kicker">also in this issue</h2>
            <Link
              to="/work"
              className="font-sans text-[0.72rem] font-bold tracking-[0.16em] text-muted-foreground uppercase hover:text-accent"
            >
              all work →
            </Link>
          </div>
          <WorkIndex projects={featured} />
        </Reveal>

        {/* ---------- pull quote ---------- */}
        {pullQuotePost ? (
          <Reveal as="figure" className="mx-auto mb-24 max-w-3xl border-y border-foreground py-14 text-center">
            <span aria-hidden className="display block text-7xl leading-none text-accent">
              “
            </span>
            <blockquote className="display -mt-4 text-3xl italic sm:text-4xl">
              their true self is often hidden in a small space that people are unable to reach.
            </blockquote>
            <figcaption className="meta mt-6">
              from{" "}
              <Link
                to="/writing/$slug"
                params={{ slug: pullQuotePost.slug }}
                className="link text-foreground"
              >
                {pullQuotePost.title}
              </Link>
            </figcaption>
          </Reveal>
        ) : null}

        {/* ---------- currently + notebook ---------- */}
        <div className="grid gap-16 sm:grid-cols-2 sm:gap-12">
          <Reveal as="section">
            <h2 className="kicker mb-6">currently</h2>
            <dl className="space-y-5">
              {now.slice(0, 4).map((entry) => (
                <div key={entry.label} className="border-t pt-4">
                  <dt className="meta">{entry.label}</dt>
                  <dd className="mt-1 text-[0.98rem]">{entry.value}</dd>
                </div>
              ))}
            </dl>
            <Link
              to="/now"
              className="mt-6 inline-block font-sans text-[0.72rem] font-bold tracking-[0.16em] text-accent uppercase hover:underline"
            >
              more on /now →
            </Link>
          </Reveal>
          <Reveal as="section" delay={120}>
            <h2 className="kicker mb-6">from the notebook</h2>
            <ul>
              {posts.slice(0, 4).map((post) => (
                <li key={post.slug} className="border-t py-4">
                  <Link
                    to="/writing/$slug"
                    params={{ slug: post.slug }}
                    className="font-display text-xl transition-colors hover:text-accent"
                  >
                    {post.title}
                  </Link>
                  <p className="meta mt-1">
                    {post.category} · {post.date}
                  </p>
                </li>
              ))}
            </ul>
            <Link
              to="/writing"
              className="mt-6 inline-block font-sans text-[0.72rem] font-bold tracking-[0.16em] text-accent uppercase hover:underline"
            >
              all writing →
            </Link>
          </Reveal>
        </div>
      </main>
      <Footer />
    </div>
  );
}
