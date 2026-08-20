import { useState } from "react";
import { Link } from "@tanstack/react-router";
import type { Project } from "@/content/projects";

export function WorkIndex({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<Project | null>(null);

  return (
    <div className="relative">
      <ul>
        {projects.map((project) => (
          <li key={project.slug}>
            <Link
              to="/work/$slug"
              params={{ slug: project.slug }}
              className="group block border-t py-6 transition-colors duration-200 hover:bg-accent/40"
              onMouseEnter={() => setActive(project)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(project)}
              onBlur={() => setActive(null)}
            >
              <span className="block text-xl lowercase">{project.title}</span>
              <span className="measure mt-1 block text-muted-foreground">
                {project.description}
              </span>
              <span className="meta mt-3 block">
                {project.stack.join(" · ")} — {project.year} · {project.status}
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {/* desktop-only hover preview */}
      <div aria-hidden className="pointer-events-none fixed top-1/3 right-10 hidden w-56 xl:block">
        {projects.map((project) => (
          <img
            key={project.slug}
            src={project.preview}
            alt=""
            width={project.previewWidth}
            height={project.previewHeight}
            loading="lazy"
            className={`absolute top-0 right-0 w-56 border transition-opacity duration-300 ${
              active?.slug === project.slug ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
