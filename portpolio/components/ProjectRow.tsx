import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { Chip, IndexChip } from "@/components/primitives";
import type { Project } from "@/lib/types";

const statusLabels: Record<Project["status"], string> = {
  live: "Live",
  "pre-launch": "Pre-launch",
  unfinished: "Learning project",
};

const MAX_BADGES = 5;

interface ProjectRowProps {
  project: Project;
  /** Position in the featured sequence, drives the index chip. */
  index: number;
  /** Flip media to the right for alternating rhythm. */
  flipped?: boolean;
}

/**
 * Featured project row: a full-width media/text split inside the 12-column
 * grid, hung from the section shelf. Reads as a spec sheet entry, not a card.
 */
export default function ProjectRow({
  project,
  index,
  flipped = false,
}: ProjectRowProps) {
  const caseStudyHref = `/projects/${project.slug}`;
  const visibleTech = project.techStack.slice(0, MAX_BADGES);
  const extraTech = project.techStack.length - visibleTech.length;

  return (
    <Reveal delay={index * 80} className="divider-row">
      <article className="grid gap-8 py-10 lg:grid-cols-12 lg:gap-10">
        <div
          className={`lg:col-span-7 ${flipped ? "lg:order-2" : "lg:order-1"}`}
        >
          <Link
            href={caseStudyHref}
            aria-label={`Case study: ${project.title}`}
            className="group block overflow-hidden rounded-md border border-border"
          >
            <Image
              src={project.image}
              alt={`Preview of ${project.title}`}
              width={1280}
              height={720}
              loading="lazy"
              decoding="async"
              className="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </Link>
        </div>

        <div
          className={`flex flex-col lg:col-span-5 ${
            flipped ? "lg:order-1" : "lg:order-2"
          }`}
        >
          <div className="flex flex-wrap items-center gap-3">
            <IndexChip n={index + 1} />
            <span className="mono-label flex items-center gap-2">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-accent"
              />
              {statusLabels[project.status]}
            </span>
            <span className="mono-label">{project.dateRange}</span>
          </div>

          <h3 className="mt-4 text-2xl font-semibold leading-snug tracking-tight text-foreground">
            <Link
              href={caseStudyHref}
              className="transition-colors hover:text-accent"
            >
              {project.title}
            </Link>
          </h3>

          <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">
            {project.oneLiner}
          </p>

          <ul
            className="mt-5 flex flex-wrap gap-1.5"
            aria-label="Technologies used"
          >
            {visibleTech.map((tech) => (
              <li key={tech}>
                <Chip>{tech}</Chip>
              </li>
            ))}
            {extraTech > 0 && (
              <li>
                <Chip>+{extraTech}</Chip>
              </li>
            )}
          </ul>

          <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-5 text-sm">
            <Link
              href={caseStudyHref}
              className="font-semibold text-accent transition-colors hover:text-accent-hover"
            >
              Case study →
            </Link>
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-muted-foreground transition-colors hover:text-accent"
              >
                Live demo ↗
              </a>
            )}
            {project.links.repo && (
              <a
                href={project.links.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-muted-foreground transition-colors hover:text-accent"
              >
                GitHub ↗
              </a>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
}
