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
          "Research in machine learning validation for biomedical data, environmental health and kidney disease, and human variation and representation in research.",
      },
      { property: "og:title", content: "research — sathmi liyanage" },
      {
        property: "og:description",
        content:
          "Clinical AI/ML validation, environmental health, and representation in scientific datasets.",
      },
    ],
  }),
  component: ResearchPage,
});

function Entry({ entry }: { entry: ResearchEntry }) {
  return (
    <li className="border-t py-6">
      <h3 className="text-xl lowercase">{entry.title}</h3>
      <p className="meta mt-2">{entry.affiliation}</p>
      <div className="measure mt-4 space-y-4 text-muted-foreground">
        {entry.body.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
      {entry.link ? (
        <p className="mt-4 text-sm lowercase">
          {entry.link.external ? (
            <a className="link" href={entry.link.to} target="_blank" rel="noreferrer">
              {entry.link.label} ↗
            </a>
          ) : (
            <Link to={entry.link.to} className="link">
              {entry.link.label} →
            </Link>
          )}
        </p>
      ) : null}
    </li>
  );
}

function ResearchPage() {
  return (
    <Page title="research">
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
        <summary className="meta mb-8 cursor-pointer list-none lowercase">
          <span className="link">earlier research</span>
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
