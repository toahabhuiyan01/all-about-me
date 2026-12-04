import type { ReactNode } from "react";

interface PanelProps {
  title?: ReactNode;
  titleAs?: "h2" | "h3" | "h4";
  /** id for the title element, so a wrapping section can aria-labelledby it. */
  titleId?: string;
  meta?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
}

/**
 * Spec-sheet panel: a bordered object with a header strip and an optional
 * footer strip. The hero's stack panel is the canonical example.
 */
export default function Panel({
  title,
  titleAs: TitleTag = "h2",
  titleId,
  meta,
  children,
  footer,
  className = "",
}: PanelProps) {
  return (
    <div className={`panel ${className}`}>
      {title && (
        <div className="panel-strip">
          <TitleTag id={titleId} className="text-sm font-semibold text-foreground">
            {title}
          </TitleTag>
          {meta && <p className="mono-label">{meta}</p>}
        </div>
      )}
      {children}
      {footer && (
        <div className="panel-strip panel-strip-footer">{footer}</div>
      )}
    </div>
  );
}
