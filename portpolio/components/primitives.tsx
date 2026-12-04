import type { ReactNode } from "react";

/** Mono micro-label: uppercase, wide-tracked — the system's smallest voice. */
export function MonoLabel({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <p className={`mono-label ${className}`}>{children}</p>;
}

/** Numbered index chip: 01, 02, 03 … marks order in a sequence. Decorative —
 *  the sequence is already conveyed by document order. */
export function IndexChip({ n }: { n: number }) {
  return (
    <span aria-hidden="true" className="index-chip">
      {String(n).padStart(2, "0")}
    </span>
  );
}

/** Tech / metadata chip. */
export function Chip({
  children,
  soft = false,
}: {
  children: ReactNode;
  soft?: boolean;
}) {
  return <span className={`chip ${soft ? "chip-soft" : ""}`}>{children}</span>;
}
