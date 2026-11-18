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
          "Professional engineering work and selected projects in search infrastructure, applied AI, and evaluating automated systems.",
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
    <Page
      title="work"
      deck="Search infrastructure, applied AI, and the evaluation of automated systems."
    >
      <Section label="professional">
        <ul>
          {experience.map((job) => (
            <li
              key={job.org}
              className="grid gap-4 border-t border-foreground/80 py-8 sm:grid-cols-[14rem_1fr] sm:gap-8"
            >
              <div>
                <h3 className="text-2xl lowercase">{job.org}</h3>
                <p className="mt-1 text-muted-foreground italic lowercase">{job.role}</p>
                <p className="meta mt-3">{job.period}</p>
              </div>
              <ul className="measure space-y-3 text-muted-foreground">
                {job.notes.map((note) => (
                  <li key={note} className="border-l-2 border-accent/60 pl-4">
                    {note}
                  </li>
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
