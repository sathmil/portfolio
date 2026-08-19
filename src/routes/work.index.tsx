import { createFileRoute } from "@tanstack/react-router";
import { Page, Section } from "@/components/Page";
import { WorkIndex } from "@/components/WorkIndex";
import { experience, projects } from "@/content/projects";

export const Route = createFileRoute("/work/")({
  head: () => ({
    meta: [
      { title: "work — sathmi liyanage" },
      {
        name: "description",
        content:
          "Professional engineering work and selected projects in search, applied AI, and computational research.",
      },
      { property: "og:title", content: "work — sathmi liyanage" },
      {
        name: "og:description",
        content: "Professional engineering work and selected projects.",
      },
    ],
  }),
  component: WorkPage,
});

function WorkPage() {
  return (
    <Page title="work">
      <Section label="professional">
        <ul>
          {experience.map((job) => (
            <li key={job.org} className="border-t py-6">
              <h3 className="text-xl lowercase">{job.org}</h3>
              <p className="mt-1 text-muted-foreground lowercase">{job.role}</p>
              <p className="meta mt-2">{job.period}</p>
              <ul className="measure mt-4 space-y-2 text-muted-foreground">
                {job.notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Section>

      <Section label="selected projects">
        <WorkIndex projects={projects} />
      </Section>
    </Page>
  );
}
