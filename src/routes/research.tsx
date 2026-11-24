import { createFileRoute, Link } from "@tanstack/react-router";
import { Page, Section } from "@/components/Page";
import { earlierResearch, researchAreas, type ResearchEntry } from "@/content/research";

export const Route = createFileRoute("/research")({
  head: () => ({
    meta: [
      { title: "research — sathmi liyanage" },
      {
        name: "description",
        content:
          "Research on whether automated systems actually work: LLM feedback on student code, sleep-scoring classifier validation, plus earlier work on environmental health and the representativeness of research data.",
      },
      { property: "og:title", content: "research — sathmi liyanage" },
      {
        property: "og:description",
        content:
          "Evaluating AI feedback in education, classifier validation, and who scientific data represents.",
      },
    ],
  }),
  component: ResearchPage,
});

function Entry({ entry }: { entry: ResearchEntry }) {
  return (
    <li className="border-t border-foreground/80 py-8">
      <h3 className="text-2xl lowercase sm:text-3xl">{entry.title}</h3>
      <p className="meta mt-3">{entry.affiliation}</p>
      <div className="measure mt-4 space-y-4 text-muted-foreground">
        {entry.body.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
      {entry.link || entry.secondaryLink ? (
        <p className="mt-5 flex flex-wrap gap-5 font-sans text-[0.72rem] font-bold tracking-[0.16em] text-accent uppercase">
          {[entry.link, entry.secondaryLink].map((link) =>
            !link ? null : link.external ? (
              <a key={link.to} className="link" href={link.to} target="_blank" rel="noreferrer">
                {link.label} ↗
              </a>
            ) : (
              <Link key={link.to} to={link.to} className="link">
                {link.label} →
              </Link>
            ),
          )}
        </p>
      ) : null}
    </li>
  );
}

function ResearchPage() {
  return (
    <Page
      title="research"
      deck="Testing whether automated systems actually work: from sleep-scoring classifiers to AI feedback on student code."
    >
      {researchAreas.map((area) => (
        <Section key={area.area} label={area.area}>
          <ul>
            {area.entries.map((entry) => (
              <Entry key={entry.title} entry={entry} />
            ))}
          </ul>
        </Section>
      ))}
      <details className="group mb-20">
        <summary className="kicker mb-8 cursor-pointer list-none">
          <span>earlier research</span>
          <span aria-hidden className="ml-2 text-faint group-open:hidden">
            +
          </span>
        </summary>
        <ul>
          {earlierResearch.map((entry) => (
            <Entry key={entry.title} entry={entry} />
          ))}
        </ul>
      </details>
    </Page>
  );
}
