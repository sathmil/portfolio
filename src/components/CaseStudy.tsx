import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";

export function CaseStudyHeader({
  title,
  subtitle,
  meta,
  links,
}: {
  title: string;
  subtitle?: string;
  meta: string;
  links?: Array<{ label: string; href: string }>;
}) {
  return (
    <header className="mb-20">
      <Link to="/work" className="meta link lowercase">
        ← work
      </Link>
      <h1 className="mt-8 text-2xl lowercase">{title}</h1>
      {subtitle ? (
        <p className="measure mt-3 text-lg text-muted-foreground italic">{subtitle}</p>
      ) : null}
      <p className="meta mt-6">{meta}</p>
      {links?.length ? (
        <p className="mt-4 flex gap-4 text-sm lowercase">
          {links.map((l) => (
            <a key={l.href} className="link" href={l.href} target="_blank" rel="noreferrer">
              {l.label} ↗
            </a>
          ))}
        </p>
      ) : null}
    </header>
  );
}

export function Chapter({
  index,
  title,
  children,
}: {
  index: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="mb-20">
      <h2 className="meta mb-6 lowercase">
        {index} / {title}
      </h2>
      <div className="measure space-y-5">{children}</div>
    </section>
  );
}
