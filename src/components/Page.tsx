import type { ReactNode } from "react";
import { Nav } from "./Nav";
import { Footer } from "./Footer";
import { Reveal } from "./Reveal";

export function Page({
  title,
  deck,
  children,
}: {
  title?: string;
  /** optional standfirst under the page headline */
  deck?: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen">
      <Nav />
      <main className="mx-auto w-full max-w-5xl px-6">
        {title ? (
          <header className="rise mb-16 sm:mb-20">
            <h1 className="display text-5xl lowercase sm:text-7xl">{title}</h1>
            {deck ? (
              <p className="measure mt-5 text-xl text-muted-foreground italic">{deck}</p>
            ) : null}
          </header>
        ) : null}
        {children}
      </main>
      <Footer />
    </div>
  );
}

export function Section({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Reveal as="section" className="mb-20 sm:mb-24">
      <h2 className="kicker mb-8">{label}</h2>
      {children}
    </Reveal>
  );
}
