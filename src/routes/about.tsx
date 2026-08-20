import { createFileRoute } from "@tanstack/react-router";
import { Page, Section } from "@/components/Page";
import { site } from "@/content/site";
import headshotAsset from "@/assets/headshot.png.asset.json";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "about — sathmi liyanage" },
      {
        name: "description",
        content:
          "Sathmi Liyanage: computer science at Stanford, by way of anthropology, biological research, and storytelling.",
      },
      { property: "og:title", content: "about — sathmi liyanage" },
      {
        property: "og:description",
        content: "From anthropology and storytelling toward engineering and information systems.",
      },
    ],
  }),
  component: AboutPage,
});

const distinctions = [
  "World Shotokan Karate-do Association Championship — Gold Medalist",
  "Scholastic Art & Writing Awards — 2× Silver Key",
  "Science Olympiad — State Champion",
  "First-author publication — International Journal of Morphology",
];

function AboutPage() {
  return (
    <Page title="about">
      <div className="sm:flex sm:items-start sm:gap-10">
        <img
          src={headshotAsset.url}
          alt="Portrait of Sathmi Liyanage"
          width={800}
          height={800}
          loading="lazy"
          className="mb-8 w-32 border object-cover sm:mb-0 sm:w-40 sm:shrink-0"
        />
        <div className="measure space-y-5">
          <p>
            I'm a computer science undergraduate at Stanford. Before that I spent several years
            doing research that had nothing obvious to do with software — craniofacial morphology,
            interviews with Indigenous communities in Sri Lanka, a stretch of computational
            chemistry — and a good deal of writing.
          </p>
          <p>
            The path here wasn't planned. I liked measuring things, and I liked the stories people
            told about the things being measured, and it took a while to notice that both are
            questions about representation: what gets recorded, what gets left out, and how much
            weight the record can carry.
          </p>
          <p>
            Now I mostly build and evaluate systems that help people find, understand, and judge
            information — search infrastructure, retrieval, and the validation work that tells you
            whether an automated system is still doing what you think it is. I'm especially
            interested in the failures that don't announce themselves.
          </p>
          <p>
            I grew up between Sri Lanka and the United States and still do research and storytelling
            work there. Outside of that: poetry, karate, and teaching — I'm a section leader for
            CS106B, which has taught me more about explaining recursion than any class ever did.
          </p>
        </div>
      </div>

      <div className="mt-20">
        <Section label="outside of code">
          <div className="measure space-y-5">
            <p>
              I founded <span className="italic">WHO WE ARE</span> in high school — a storytelling
              nonprofit focused on amplifying first-person narratives from historically
              underrepresented communities. It has since published 50+ first-person narratives from
              contributors in 7+ countries, in writing, video, and audio, and was covered in The
              Sunday Times.
            </p>
            <p>
              It's the longest-running thing I've made, and the one that most shaped what I pay
              attention to now.
            </p>
          </div>
        </Section>

        <Section label="a few things i'm proud of">
          <ul className="space-y-2 text-muted-foreground">
            {distinctions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Section>

        <p className="flex flex-wrap gap-5 lowercase">
          <a className="link" href={site.links.github} target="_blank" rel="noreferrer">
            github ↗
          </a>
          <a className="link" href={site.links.linkedin} target="_blank" rel="noreferrer">
            linkedin ↗
          </a>
          <a className="link" href={site.links.email}>
            email ↗
          </a>
        </p>
      </div>
    </Page>
  );
}
