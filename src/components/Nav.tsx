import { Link } from "@tanstack/react-router";
import { nav, site } from "@/content/site";

export function Nav() {
  return (
    <header className="mx-auto w-full max-w-3xl px-6 pt-10 pb-16 sm:pt-14">
      <nav
        aria-label="primary"
        className="flex flex-col gap-4 sm:flex-row sm:items-baseline sm:justify-between"
      >
        <Link to="/" className="link text-base lowercase">
          {site.name}
        </Link>
        <ul className="flex flex-wrap items-baseline gap-x-5 gap-y-1 text-[0.95rem] lowercase text-muted-foreground">
          {nav.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                className="link"
                activeProps={{ className: "link text-foreground" }}
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <a className="link" href={site.resumeUrl} target="_blank" rel="noreferrer">
              résumé ↗
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
