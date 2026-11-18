import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/Page";
import { Reveal } from "@/components/Reveal";
import { now, nowUpdated } from "@/content/now";

export const Route = createFileRoute("/now")({
  head: () => ({
    meta: [
      { title: "now — sathmi liyanage" },
      {
        name: "description",
        content: "What Sathmi Liyanage is teaching, researching, and building right now.",
      },
      { property: "og:title", content: "now — sathmi liyanage" },
      { property: "og:description", content: "A short snapshot of current work." },
    ],
  }),
  component: NowPage,
});

function NowPage() {
  return (
    <Page title="now" deck="What I’m teaching, researching, and building this season.">
      <dl>
        {now.map((entry, i) => (
          <Reveal
            key={entry.label}
            delay={i * 70}
            className="grid gap-2 border-t border-foreground/80 py-6 sm:grid-cols-[12rem_1fr] sm:gap-8"
          >
            <dt className="display text-2xl text-accent italic">{entry.label}</dt>
            <dd className="measure text-lg">{entry.value}</dd>
          </Reveal>
        ))}
      </dl>
      <p className="meta mt-16">last updated — {nowUpdated}</p>
    </Page>
  );
}
