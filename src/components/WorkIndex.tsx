import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import type { Project } from "@/content/projects";
import { Reveal } from "./Reveal";

/** Magazine-style table of contents: numbered features with their figure alongside. */
export function WorkIndex({ projects }: { projects: Project[] }) {
  return (
    <ol>
      {projects.map((project, i) => {
        const linked = project.hasCaseStudy !== false;
        const rowClass =
          "group grid gap-6 border-t border-foreground/80 py-8 sm:grid-cols-[4rem_1fr_15rem] sm:gap-8";
        const content: ReactNode = (
          <>
            <span className="display text-4xl text-accent italic">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="block">
              <span
                className={`block font-display text-2xl lowercase transition-colors sm:text-3xl ${linked ? "group-hover:text-accent" : ""}`}
              >
                {project.title}
              </span>
              <span className="measure mt-3 block text-muted-foreground">
                {project.description}
              </span>
              <span className="meta mt-4 block">
                {project.stack.join(" · ")} — {project.year}
              </span>
              {linked ? (
                <span className="mt-4 inline-block font-sans text-[0.72rem] font-bold tracking-[0.16em] text-accent uppercase">
                  read the story{" "}
                  <span className="inline-block transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </span>
              ) : (
                <span className="mt-4 inline-block font-sans text-[0.72rem] font-bold tracking-[0.16em] text-muted-foreground uppercase">
                  write-up coming soon
                </span>
              )}
            </span>
            {project.preview ? (
              <span className="block self-start overflow-hidden border bg-paper">
                <img
                  src={project.preview}
                  alt={project.previewAlt ?? ""}
                  width={project.previewWidth}
                  height={project.previewHeight}
                  loading="lazy"
                  className="w-full transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </span>
            ) : (
              <span className="hidden self-start border border-dashed bg-paper px-4 py-10 text-center sm:block">
                <span className="meta">in progress</span>
              </span>
            )}
          </>
        );
        return (
          <Reveal as="li" key={project.slug} delay={i * 80}>
            {linked ? (
              <Link to="/work/$slug" params={{ slug: project.slug }} className={rowClass}>
                {content}
              </Link>
            ) : (
              <div className={rowClass}>{content}</div>
            )}
          </Reveal>
        );
      })}
    </ol>
  );
}
