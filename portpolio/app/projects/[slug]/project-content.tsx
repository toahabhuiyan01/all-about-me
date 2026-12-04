import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/Reveal";
import DetailSection from "@/components/DetailSection";
import Panel from "@/components/Panel";
import { Chip, IndexChip } from "@/components/primitives";
import { getProject, profile, siteUrl } from "@/lib/content";

interface ProjectContentProps {
  params: Promise<{ slug: string }>;
}

const statusLabels = {
  live: "Live product",
  "pre-launch": "Pre-launch",
  unfinished: "Learning project",
} as const;

export default async function ProjectContent({ params }: ProjectContentProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const url = `/projects/${project.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["SoftwareSourceCode", "CreativeWork"],
    name: project.title,
    description: project.seoDescription,
    url: siteUrl(url),
    keywords: project.techStack.join(", "),
    dateCreated: project.dateRange,
    programmingLanguage: "TypeScript",
    codeRepository: project.links.repo ?? undefined,
    author: {
      "@type": "Person",
      name: profile.name,
      url: siteUrl("/"),
    },
  };

  return (
    <article className="mx-auto max-w-4xl px-5 py-14">
      <JsonLd data={jsonLd} />

      <Reveal>
        <Link
          href="/#projects"
          className="mono-label inline-flex items-center gap-2 transition-colors hover:text-accent"
        >
          <span aria-hidden="true">←</span> All projects
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
          <IndexChip n={1} />
          <span className="mono-label flex items-center gap-2">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
            {statusLabels[project.status]}
          </span>
          <span className="mono-label">
            {project.type === "launch" ? "Shipped product" : "Experiment"}
          </span>
          <span className="mono-label">{project.dateRange}</span>
        </div>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          {project.oneLiner}
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Live demo <span aria-hidden="true">↗</span>
            </a>
          )}
          {project.links.repo && (
            <a
              href={project.links.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              GitHub <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </Reveal>

      <Reveal delay={80} className="mt-10">
        <Image
          src={project.image}
          alt={`Preview of ${project.title}`}
          width={1280}
          height={720}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="w-full rounded-md border border-border object-cover"
        />
      </Reveal>

      <div className="mt-12 space-y-12">
        <Reveal>
          <DetailSection label="01 / The problem" title="What needed solving">
            <p className="max-w-2xl leading-relaxed text-muted-foreground">
              {project.problem}
            </p>
          </DetailSection>
        </Reveal>

        <Reveal>
          <DetailSection label="02 / The approach" title="What I built">
            <ul>
              {project.approach.map((item, index) => (
                <li
                  key={item}
                  className="divider-row flex flex-wrap items-baseline gap-x-4 gap-y-1.5 py-4"
                >
                  <IndexChip n={index + 1} />
                  <p className="max-w-2xl flex-1 leading-relaxed text-muted-foreground">
                    {item}
                  </p>
                </li>
              ))}
            </ul>
          </DetailSection>
        </Reveal>

        <Reveal>
          <DetailSection label="03 / Architecture" title="How it fits together">
            <p className="max-w-2xl leading-relaxed text-muted-foreground">
              {project.architecture}
            </p>
            <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technology stack">
              {project.techStack.map((tech) => (
                <li key={tech}>
                  <Chip>{tech}</Chip>
                </li>
              ))}
            </ul>
          </DetailSection>
        </Reveal>

        <Reveal>
          <DetailSection
            label="04 / The hard part"
            title="What was actually difficult"
          >
            <p className="max-w-2xl leading-relaxed text-muted-foreground">
              {project.challenge}
            </p>
          </DetailSection>
        </Reveal>

        <Reveal>
          <DetailSection label="05 / Outcome" title="What it changed">
            <p className="max-w-2xl leading-relaxed text-muted-foreground">
              {project.outcome}
            </p>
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
              {project.type === "launch" ? "Shipped product" : "Experiment"} /{" "}
              {project.dateRange}
            </p>
          }
        >
          <div className="p-6">
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Read the{" "}
              <Link
                href="/#experience"
                className="font-medium text-accent transition-colors hover:text-accent-hover"
              >
                work experience
              </Link>{" "}
              or{" "}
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
