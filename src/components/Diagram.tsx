import type { ReactNode } from "react";

/**
 * Minimal monochrome diagram primitives: thin lines, plain labels, no icons.
 * Wrap in <DiagramFrame> so it scrolls horizontally on narrow screens.
 */
export function DiagramFrame({
  caption,
  children,
}: {
  caption?: string;
  children: ReactNode;
}) {
  return (
    <figure className="my-12">
      <div className="-mx-6 overflow-x-auto px-6">{children}</div>
      {caption ? (
        <figcaption className="meta mt-4 lowercase">{caption}</figcaption>
      ) : null}
    </figure>
  );
}

export function Flow({ steps }: { steps: string[] }) {
  return (
    <div className="flex min-w-max items-center gap-3">
      {steps.map((step, i) => (
        <span key={step} className="flex items-center gap-3">
          <span className="border px-3 py-1.5 font-mono text-[0.7rem] whitespace-nowrap">
            {step}
          </span>
          {i < steps.length - 1 ? (
            <span aria-hidden className="text-faint">
              →
            </span>
          ) : null}
        </span>
      ))}
    </div>
  );
}
