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
          "Sathmi Liyanage: computer science at Stanford, with interests in AI, medicine, and public policy.",
      },
      { property: "og:title", content: "about — sathmi liyanage" },
      {
        property: "og:description",
        content: "Computer science at the intersection of AI, medicine, and public policy.",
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
            I'm a computer science undergraduate at Stanford interested in the intersection of
            artificial intelligence, medicine, and public policy.
          </p>
          <p>
            My path into technology began with questions about people. Through research in Sri
            Lanka's Indigenous Vedda communities, computational biology, and clinical science, I
            became interested in how information is collected, interpreted, and used to make
            decisions — and whose experiences are overlooked in the process.
          </p>
          <p>
            That curiosity eventually led me to computer science. I've since worked on information
            retrieval systems, AI-powered applications, and machine learning validation in
            biomedical research. I'm especially interested in how AI can support clinical
            decision-making, improve access to healthcare, and make complex information more useful
            and trustworthy.
          </p>
          <p>
            I'm also interested in the policy questions that accompany these technologies: who
            benefits from them, how we evaluate their reliability, and what it takes to make their
            benefits accessible to underserved populations.
          </p>
          <p>
            Outside of research and engineering, I teach computer science at Stanford, write, and
            have spent years working on storytelling initiatives. I still believe that understanding
            people's experiences is just as important as understanding the systems we build for
            them.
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
