import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="mx-auto w-full max-w-3xl px-6 pt-24 pb-16">
      <div className="flex flex-wrap items-baseline justify-between gap-3 border-t pt-6 text-sm text-faint">
        <p className="lowercase">© 2026 sathmi liyanage</p>
        <p className="flex gap-4 lowercase">
          <a className="link" href={site.links.github} target="_blank" rel="noreferrer">
            github
          </a>
          <a className="link" href={site.links.linkedin} target="_blank" rel="noreferrer">
            linkedin
          </a>
          <a className="link" href={site.links.email}>
            email
          </a>
        </p>
      </div>
    </footer>
  );
}
