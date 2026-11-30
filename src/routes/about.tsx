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
          "Sathmi Liyanage: computer science at Stanford, studying when automated systems fail and who pays for it — from ML classifiers to AI feedback in education.",
      },
      { property: "og:title", content: "about — sathmi liyanage" },
      {
        property: "og:description",
        content: "When automated systems fail, and who pays."
      },
    ],
  }),
  component: AboutPage,
});

const distinctions = [
  "World Shotokan Karate-do Association Championship — Gold Medalist, 2023",
  "USA Open — Gold Medalist, 2022",
  "Junior USA Karate Team",
  "Scholastic Art & Writing Awards — Silver Key, 2024",
  "Science Olympiad — State Champion",
  "First-author publication — International Journal of Morphology, 2024",
];

function AboutPage() {
  return (
    <Page title="about" deck="When automated systems fail, and who pays.">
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
            I’m a Stanford CS sophomore, and one question connects everything I work on: when an
            automated system fails, who pays? Right now that means evaluation — testing whether ML
            systems hold up under the conditions where their mistakes matter, and whether the
            metrics we report would even show it if they didn’t.
          </p>
          <p>
            I started outside computer science. I measured craniofacial variation in Sri Lanka’s
            Indigenous Vedda community and published it as a first author. I conducted ethnographic
            interviews, and helped design a study of heat exposure and kidney disease among Sri
            Lankan farm workers. Every time, the same pattern: the people a system overlooks are the
            ones who absorb its failures.
          </p>
          <p>
            In computer science, I found that pattern in the numbers. A sleep classifier I validated
            agreed with experts 93.7% of the time, and quietly lost its REM detection under one drug
            dose. Accuracy reported alone is a vanity metric. Now I’m asking the same question of
            educational AI: when an LLM judges feedback on student code, does it agree with expert
            teachers, and does that feedback actually help students learn?
          </p>
          <p>
            When I have a target, I go tunnel-vision. That’s how I won gold at a world karate
            championship. Outside research, I’m a CS106 section leader, I write, and I’ve spent
            years building WHO WE ARE, a storytelling initiative for underrepresented voices.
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
