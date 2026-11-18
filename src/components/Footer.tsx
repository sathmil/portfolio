import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="mx-auto w-full max-w-5xl px-6 pt-24 pb-16">
      <div className="rule-double" />
      <div className="flex flex-col gap-6 pt-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="display text-2xl lowercase">{site.name}</p>
          <p className="meta mt-2">© 2026 · stanford, california</p>
        </div>
        <p className="flex gap-5 font-sans text-[0.72rem] font-medium tracking-[0.16em] text-muted-foreground uppercase">
          <a className="hover:text-accent" href={site.links.github} target="_blank" rel="noreferrer">
            github
          </a>
          <a
            className="hover:text-accent"
            href={site.links.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            linkedin
          </a>
          <a className="hover:text-accent" href={site.links.email}>
            email
          </a>
        </p>
      </div>
    </footer>
  );
}
