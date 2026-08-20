import { createFileRoute } from "@tanstack/react-router";
import { Page, Section } from "@/components/Page";
import { site } from "@/content/site";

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
          src="/headshot.png"
          alt="Portrait of Sathmi Liyanage"
          width={800}
          height={800}
          loading="lazy"
          className="mb-8 w-32 border object-cover sm:mb-0 sm:w-40 sm:shrink-0"
        />
        <div className="measure space-y-5">
          <p>
            I'm a computer science undergraduate at Stanford. Before software became the center of
            what I was doing, I spent several years moving through very different kinds of research
            — craniofacial morphology, cultural anthropology, computational chemistry — alongside a
            lot of writing.
          </p>
          <p>
            That path wasn't especially planned. I was interested in people, in what gets measured
            about them, and in what gets lost when complicated information is reduced to something
            easier to represent. Those questions eventually pulled me toward computer science.
          </p>
          <p>
            Now I spend most of my time building and evaluating systems for finding, organizing, and
            interpreting information — from search infrastructure to automated sleep scoring. I'm
            especially interested in systems that appear to work until you look closely at where and
            how they fail.
          </p>
          <p>
            Outside of code, I've spent years writing, doing research connected to Sri Lanka,
            teaching, and working on WHO WE ARE. I also competed in karate for a decade and still
            occasionally write poetry.
          </p>
        </div>
      </div>

      <div className="mt-20">
        <Section label="outside of code">
          <div className="measure space-y-5">
            <p>
              <span className="italic">WHO WE ARE</span> is a storytelling nonprofit I founded to
              amplify first-person narratives from historically underrepresented communities. I
              founded it while I was in high school; it has since published 50+ first-person
              narratives from contributors in 7+ countries, across writing, audio, and video
              storytelling, and was featured in The Sunday Times.
            </p>
            <p>
              It's the longest-running thing I've made, and the one that most shaped what I pay
              attention to now.
            </p>
            <p>
              <a
                className="link"
                href="https://tellthemwhoweare.org/"
                target="_blank"
                rel="noreferrer"
              >
                visit WHO WE ARE ↗
              </a>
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
