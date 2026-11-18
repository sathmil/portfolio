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
    <header className="rise mb-20 border-b border-foreground pb-12">
      <Link to="/work" className="kicker">
        work
      </Link>
      <h1 className="display mt-6 text-4xl lowercase sm:text-6xl">{title}</h1>
      {subtitle ? (
        <p className="measure mt-5 text-xl text-muted-foreground italic">{subtitle}</p>
      ) : null}
      <p className="meta mt-6">{meta}</p>
      {links?.length ? (
        <p className="mt-5 flex flex-wrap gap-5 font-sans text-[0.72rem] font-bold tracking-[0.16em] text-accent uppercase">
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
      <h2 className="mb-6 flex items-baseline gap-4">
        <span className="display text-4xl text-accent italic">{index}</span>
        <span className="kicker">{title}</span>
      </h2>
      <div className="measure space-y-5">{children}</div>
    </section>
  );
}
