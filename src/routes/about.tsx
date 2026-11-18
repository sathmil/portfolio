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
          "Sathmi Liyanage: computer science at Stanford, interested in machine learning, information retrieval, and trustworthy AI for healthcare.",
      },
      { property: "og:title", content: "about — sathmi liyanage" },
      {
        property: "og:description",
        content: "Computer science, trustworthy AI, and the people data fails to represent.",
      },
    ],
  }),
  component: AboutPage,
});

const distinctions = [
  "World Shotokan Karate-do Association Championship — Gold Medalist, 2023",
  "USA Open — Gold Medalist, 2022",
  "Scholastic Art & Writing Awards — 2× Silver Key",
  "Science Olympiad — State Champion",
  "First-author publication — International Journal of Morphology",
];

function AboutPage() {
  return (
    <Page title="about" deck="Computer science, trustworthy AI, and the people data fails to represent.">
      <div className="sm:flex sm:items-start sm:gap-10">
        <img
          src="/headshot.png"
          alt="Portrait of Sathmi Liyanage"
          width={800}
          height={800}
          loading="lazy"
          className="rise mb-8 w-40 border object-cover sm:mb-0 sm:w-60 sm:shrink-0"
        />
        <div className="measure space-y-5 text-lg">
          <p>
            I'm a computer science undergraduate at Stanford interested in machine learning,
            information retrieval, and the ways computational systems influence human decisions.
          </p>
          <p>
            My path into computer science started outside of it. Before working on search engines
            and automated classifiers, I studied craniofacial variation among Sri Lanka's Indigenous
            Vedda community, conducted ethnographic interviews, and participated in biomedical
            research. Those experiences left me with a question that still shapes my work: what
            happens when the information we collect, represent, or analyze fails to capture the
            people it is supposed to describe?
          </p>
          <p>
            Today, I work across software engineering and biomedical research. I've built search and
            retrieval systems, investigated the reliability of automated sleep-scoring methods, and
            contributed to research on occupational heat exposure and kidney health among
            agricultural workers in Sri Lanka.
          </p>
          <p>
            I'm particularly interested in applying rigorous computational methods to meaningful
            clinical questions, and in understanding how we can make AI systems more reliable,
            interpretable, and equitable.
          </p>
          <p>
            Outside of research and engineering, I teach computer science at Stanford, write, and
            have spent several years building WHO WE ARE, a storytelling initiative centered on
            underrepresented voices.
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
          <ul className="grid gap-x-8 sm:grid-cols-2">
            {distinctions.map((item) => (
              <li key={item} className="border-t py-4 text-muted-foreground">
                {item}
              </li>
            ))}
          </ul>
        </Section>

        <p className="flex flex-wrap gap-5 font-sans text-[0.72rem] font-bold tracking-[0.16em] text-accent uppercase">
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
