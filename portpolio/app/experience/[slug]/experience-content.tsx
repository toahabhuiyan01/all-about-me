import type { CSSProperties } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/Reveal";
import DetailSection from "@/components/DetailSection";
import Panel from "@/components/Panel";
import { Chip, IndexChip } from "@/components/primitives";
import { getExperienceCase, profile, siteUrl } from "@/lib/content";

interface ExperienceContentProps {
  params: Promise<{ slug: string }>;
}

export default async function ExperienceContent({
  params,
}: ExperienceContentProps) {
  const { slug } = await params;
  const caseStudy = getExperienceCase(slug);
  const entry = profile.experience.find((e) => e.slug === slug);
  if (!caseStudy || !entry) notFound();

  const url = `/experience/${slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: `${entry.role} at ${entry.company} — case study`,
        description: caseStudy.seoDescription,
        url: siteUrl(url),
        author: { "@type": "Person", name: profile.name, url: siteUrl("/") },
        publisher: { "@type": "Person", name: profile.name },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl("/") },
          {
            "@type": "ListItem",
            position: 2,
            name: "Experience",
            item: siteUrl("/#experience"),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: entry.company,
            item: siteUrl(url),
          },
        ],
      },
    ],
  };

  return (
    <article className="mx-auto max-w-4xl px-5 py-14">
      <JsonLd data={jsonLd} />

      <Reveal>
        <Link
          href="/#experience"
          className="mono-label inline-flex items-center gap-2 transition-colors hover:text-accent"
        >
          <span aria-hidden="true">←</span> All experience
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
          <IndexChip n={1} />
          <span className="mono-label flex items-center gap-2">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
            {entry.company}
          </span>
          <span className="mono-label">{entry.location}</span>
          <span className="mono-label">{entry.dates}</span>
        </div>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
          {entry.role}
        </h1>

        <ul
          role="list"
          className="mt-8 grid grid-cols-1 gap-x-6 gap-y-6 border-t border-border pt-8 sm:grid-cols-2"
        >
          {caseStudy.outcomes.map((outcome, index) => (
            <li
              key={outcome}
              className="hero-rise lg:border-l lg:border-border lg:pl-6"
              style={{ "--d": `${index * 90}ms` } as CSSProperties}
            >
              <p className="mono-label">
                Outcome {String(index + 1).padStart(2, "0")}
              </p>
              <p className="mt-2 max-w-[18rem] text-2xl font-semibold leading-snug tracking-tight text-foreground tabular-nums">
                {outcome}
              </p>
            </li>
          ))}
        </ul>

        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          {caseStudy.overview}
        </p>
      </Reveal>

      <div className="mt-12 space-y-12">
        <Reveal>
          <DetailSection label="01 / Problems" title="Problems I solved">
            <ul>
              {caseStudy.problemsSolved.map((problem, index) => (
                <li key={problem.title} className="divider-row py-6">
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
                    <IndexChip n={index + 1} />
                    <h3 className="text-base font-semibold leading-snug text-foreground">
                      {problem.title}
                    </h3>
                  </div>
                  <dl className="mt-4 space-y-2.5">
                    <div className="sm:flex sm:gap-3">
                      <dt className="mono-label shrink-0 pt-1 sm:w-24">
                        The issue
                      </dt>
                      <dd className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
                        {problem.issue}
                      </dd>
                    </div>
                    <div className="sm:flex sm:gap-3">
                      <dt className="mono-label shrink-0 pt-1 sm:w-24">
                        What I did
                      </dt>
                      <dd className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
                        {problem.approach}
                      </dd>
                    </div>
                    <div className="sm:flex sm:gap-3">
                      <dt className="mono-label shrink-0 pt-1 text-accent sm:w-24">
                        Impact
                      </dt>
                      <dd className="max-w-2xl text-sm font-medium leading-relaxed text-foreground">
                        {problem.impact}
                      </dd>
                    </div>
                  </dl>
                </li>
              ))}
            </ul>
          </DetailSection>
        </Reveal>

        <Reveal>
          <DetailSection label="02 / Shipped" title="Features shipped">
            <ul>
              {caseStudy.shipped.map((group, index) => (
                <li key={group.product} className="divider-row py-6">
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
                    <IndexChip n={index + 1} />
                    <h3 className="text-base font-semibold text-foreground">
                      {group.product}
                    </h3>
                    <p className="mono-label">{group.summary}</p>
                  </div>
                  <ul className="mt-4 space-y-1.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="max-w-2xl text-sm leading-relaxed text-muted-foreground"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </DetailSection>
        </Reveal>

        <Reveal>
          <DetailSection label="03 / Projects" title="Projects delivered">
            <ul>
              {caseStudy.projects.map((project, index) => (
                <li
                  key={project.name}
                  className="divider-row flex flex-wrap items-baseline gap-x-4 gap-y-1.5 py-4"
                >
                  <IndexChip n={index + 1} />
                  <p className="text-sm font-semibold text-foreground">
                    {project.name}
                  </p>
                  {project.repo && (
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mono-label text-accent transition-colors hover:text-accent-hover"
                    >
                      GitHub <span aria-hidden="true">↗</span>
                    </a>
                  )}
                  <p className="max-w-2xl flex-1 text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                </li>
              ))}
            </ul>
          </DetailSection>
        </Reveal>

        <Reveal>
          <DetailSection
            label="04 / Improvements"
            title="Improvements I introduced"
          >
            <ul>
              {caseStudy.improvements.map((improvement, index) => (
                <li
                  key={improvement}
                  className="divider-row flex flex-wrap items-baseline gap-x-4 gap-y-1.5 py-4"
                >
                  <IndexChip n={index + 1} />
                  <p className="max-w-2xl flex-1 leading-relaxed text-muted-foreground">
                    {improvement}
                  </p>
                </li>
              ))}
            </ul>
          </DetailSection>
        </Reveal>

        <Reveal>
          <DetailSection label="05 / Stack" title="Technologies">
            <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
              {caseStudy.tech.map((tech) => (
                <li key={tech}>
                  <Chip>{tech}</Chip>
                </li>
              ))}
            </ul>
          </DetailSection>
        </Reveal>
      </div>

      <Reveal className="mt-14">
        <Panel
          titleAs="h3"
          title="Want the full picture?"
          meta="Next"
          footer={
            <p className="mono-label">
              {entry.role} / {entry.dates}
            </p>
          }
        >
          <div className="p-6">
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Browse{" "}
              <Link
                href="/#experience"
                className="font-medium text-accent transition-colors hover:text-accent-hover"
              >
                all experience
              </Link>
              , see{" "}
              <Link
                href="/#projects"
                className="font-medium text-accent transition-colors hover:text-accent-hover"
              >
                personal projects
              </Link>
              , or{" "}
              <Link
                href="/#contact"
                className="font-medium text-accent transition-colors hover:text-accent-hover"
              >
                get in touch
              </Link>
              .
            </p>
          </div>
        </Panel>
      </Reveal>
    </article>
  );
}
