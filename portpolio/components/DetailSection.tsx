import type { ReactNode } from "react";

interface DetailSectionProps {
  /** "01 / The problem" style mono label. */
  label: string;
  title: string;
  children: ReactNode;
}

/**
 * Case-study section header: a mono label over a hairline rule, then the
 * heading. Mirrors the home page's section shelf so detail pages read as the
 * same spec sheet.
 */
export default function DetailSection({
  label,
  title,
  children,
}: DetailSectionProps) {
  return (
    <section>
      <p className="mono-label">{label}</p>
      <h2 className="mt-3 border-t border-border pt-5 text-2xl font-semibold tracking-tight text-foreground">
        {title}
      </h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}
