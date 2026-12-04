import Link from "next/link";
import Section from "@/components/Section";
import Reveal from "@/components/Reveal";
import { getExperienceWithCases } from "@/lib/content";

const MAX_CHIPS = 4;

export default function Experience() {
  const entries = getExperienceWithCases();

  return (
    <Section
      id="experience"
      index={2}
      title="Four roles, each with the receipts."
      lead="Reverse-chronological. Every entry links to a case study with the problems, the features, and the improvements behind it."
    >
      {/* The spine starts at the first entry's first line, so the list needs
          top clearance — otherwise the rule, the spine and the index chip all
          land on the same pixel and collide. */}
      <ol className="border-border pt-2 lg:border-l lg:pl-10">
        {entries.map(({ entry, caseStudy }, index) => (
          <Reveal
            key={`${entry.company}-${entry.dates}`}
            as="li"
            delay={index * 60}
            className="divider-row relative py-8"
          >
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
              <span className="index-chip shrink-0">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="text-lg font-semibold leading-snug text-foreground">
                {entry.role}
                <span className="text-muted-foreground"> · {entry.company}</span>
              </h3>
              <p className="mono-label ml-auto">{entry.dates}</p>
            </div>

            <p className="mono-label mt-3">{entry.location}</p>

            <ul className="mt-4 space-y-2.5">
              {entry.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex max-w-3xl gap-3 leading-relaxed text-muted-foreground"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-accent/60"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            {caseStudy && (
              <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-border pt-4">
                <span className="mono-label mr-1">Shipped</span>
                {caseStudy.shipped.slice(0, MAX_CHIPS).map((group) => (
                  <span key={group.product} className="chip">
                    {group.product}
                  </span>
                ))}
                {caseStudy.shipped.length > MAX_CHIPS && (
                  <span className="chip border-dashed">
                    +{caseStudy.shipped.length - MAX_CHIPS}
                  </span>
                )}
                <Link
                  href={`/experience/${entry.slug}`}
                  className="ml-auto text-sm font-semibold text-accent transition-colors hover:text-accent-hover"
                >
                  Case study →
                </Link>
              </div>
            )}
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
