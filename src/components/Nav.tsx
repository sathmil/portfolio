import { Link } from "@tanstack/react-router";
import { nav, site } from "@/content/site";

/** Masthead for inner pages: dateline, nameplate, section nav, double rule. */
export function Nav() {
  return (
    <header className="mx-auto w-full max-w-5xl px-6 pt-6 pb-14 sm:pb-20">
      <div className="meta flex items-center justify-between border-b pb-3">
        <span>stanford, california</span>
        <span className="hidden sm:inline">computer science · class of 2029</span>
      </div>
      <nav
        aria-label="primary"
        className="flex flex-col gap-4 py-6 sm:flex-row sm:items-end sm:justify-between"
      >
        <Link
          to="/"
          className="display text-3xl lowercase transition-colors hover:text-accent sm:text-4xl"
        >
          {site.name}
        </Link>
        <ul className="flex flex-wrap items-baseline gap-x-5 gap-y-1 font-sans text-[0.72rem] font-medium tracking-[0.16em] text-muted-foreground uppercase">
          {nav.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                className="transition-colors hover:text-accent"
                activeProps={{ className: "text-accent" }}
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <a
              className="transition-colors hover:text-accent"
              href={site.resumeUrl}
              target="_blank"
              rel="noreferrer"
            >
              résumé ↗
            </a>
          </li>
        </ul>
      </nav>
      <div className="rule-double" />
    </header>
  );
}
