import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  /** Position in the page sequence — drives the "Sec / 01" shelf label. */
  index?: number;
  title: string;
  /** Right-hand lead line on the shelf head. */
  lead?: string;
  children: ReactNode;
}

/**
 * Section shelf: a full-bleed hairline head carrying a mono label and lead,
 * then the heading and content inside the 12-column grid. Every section hangs
 * from this band, so the page reads as one continuous spec sheet.
 */
export default function Section({
  id,
  index,
  title,
  lead,
  children,
}: SectionProps) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-border">
      <div className="mx-auto max-w-6xl px-5">
        <div className="section-shelf-head">
          <p className="mono-label flex items-center gap-2.5">
            <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
            {index !== undefined ? `Sec / ${String(index).padStart(2, "0")}` : title}
          </p>
          {lead && (
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              {lead}
            </p>
          )}
        </div>

        <h2 className="mt-10 max-w-3xl text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.05]">
          {title}
        </h2>

        <div className="mt-10 pb-16 sm:pb-20">{children}</div>
      </div>
    </section>
  );
}
