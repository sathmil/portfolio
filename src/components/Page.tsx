import type { ReactNode } from "react";
import { Nav } from "./Nav";
import { Footer } from "./Footer";

export function Page({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <div className="min-h-screen">
      <Nav />
      <main className="mx-auto w-full max-w-3xl px-6">
        {title ? <h1 className="mb-14 text-2xl lowercase">{title}</h1> : null}
        {children}
      </main>
      <Footer />
    </div>
  );
}

export function Section({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className="mb-20">
      <h2 className="meta mb-8 lowercase">{label}</h2>
      {children}
    </section>
  );
}
