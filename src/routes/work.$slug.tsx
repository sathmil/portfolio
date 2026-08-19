import { createFileRoute, notFound } from "@tanstack/react-router";
import { Page } from "@/components/Page";
import { projects } from "@/content/projects";
import { TriedAndTold } from "@/components/case-studies/TriedAndTold";
import { Somnivore } from "@/components/case-studies/Somnivore";
import { Stackd } from "@/components/case-studies/Stackd";

const caseStudies: Record<string, () => React.JSX.Element> = {
  "tried-and-told": TriedAndTold,
  somnivore: Somnivore,
  stackd: Stackd,
};

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const project = projects.find((p) => p.slug === params.slug);
    if (!project || !caseStudies[params.slug]) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "not found — sathmi liyanage" }, { name: "robots", content: "noindex" }],
      };
    }
    const { project } = loaderData;
    return {
      meta: [
        { title: `${project.title} — sathmi liyanage` },
        { name: "description", content: project.description },
        { property: "og:title", content: project.title },
        { property: "og:description", content: project.description },
        { property: "og:type", content: "article" },
      ],
    };
  },
  component: CaseStudyPage,
});

function CaseStudyPage() {
  const { project } = Route.useLoaderData();
  const Body = caseStudies[project.slug]!;
  return (
    <Page>
      <Body />
    </Page>
  );
}
