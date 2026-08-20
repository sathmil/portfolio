import { createFileRoute, Link } from "@tanstack/react-router";
import { Page, Section } from "@/components/Page";
import { currentResearch, previousResearch, type ResearchEntry } from "@/content/research";

export const Route = createFileRoute("/research")({
  head: () => ({
    meta: [
      { title: "research — sathmi liyanage" },
      {
        name: "description",
        content:
          "Sleep and computational research at Stanford's Heller Laboratory, craniofacial morphology, cultural anthropology, and earlier computational chemistry.",
      },
      { property: "og:title", content: "research — sathmi liyanage" },
      {
        property: "og:description",
        content:
          "Current and previous research, from sleep classifiers to craniofacial morphology.",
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
      <Section label="current">
        <ul>
          {currentResearch.map((entry) => (
            <Entry key={entry.title} entry={entry} />
          ))}
        </ul>
      </Section>
      <Section label="previous">
        <ul>
          {previousResearch.map((entry) => (
            <Entry key={entry.title} entry={entry} />
          ))}
        </ul>
      </Section>
    </Page>
  );
}
