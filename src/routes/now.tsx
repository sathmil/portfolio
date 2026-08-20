import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/Page";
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
    <Page title="now">
      <dl className="space-y-8">
        {now.map((entry) => (
          <div key={entry.label}>
            <dt className="meta lowercase">{entry.label}</dt>
            <dd className="mt-1">{entry.value}</dd>
          </div>
        ))}
      </dl>
      <p className="meta mt-20 lowercase">last updated — {nowUpdated}</p>
    </Page>
  );
}
