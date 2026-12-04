import Link from "next/link";
import Section from "@/components/Section";
import ProjectRow from "@/components/ProjectRow";
import Reveal from "@/components/Reveal";
import { otherProjects, profile, featuredProjects } from "@/lib/content";

export default function Projects() {
  return (
    <>
      <Section
        id="projects"
        index={3}
        title="Shipped products, not tutorials."
        lead="Each entry links to a case study: the problem, the approach, the architecture, and the outcome."
      >
        <div>
          {featuredProjects.map((project, index) => (
            <ProjectRow
              key={project.slug}
              project={project}
              index={index}
              flipped={index % 2 === 1}
            />
          ))}
        </div>
      </Section>

      <Section
        id="more-projects"
        index={4}
        title="Also on the record."
        lead="Shorter work and experiments that still show the range."
      >
        <div>
          {otherProjects.map((project, index) => (
            <Reveal
              key={project.slug}
              delay={index * 60}
              className="divider-row"
            >
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2 py-5">
                <span className="index-chip shrink-0">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="text-base font-semibold text-foreground">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="transition-colors hover:text-accent"
                  >
                    {project.shortTitle}
                  </Link>
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground sm:flex-1">
                  {project.oneLiner}
                </p>
                <p className="mono-label">{project.dateRange}</p>
                <Link
                  href={`/projects/${project.slug}`}
                  className="text-sm font-semibold text-accent transition-colors hover:text-accent-hover"
                >
                  Case study →
                </Link>
              </div>
            </Reveal>
          ))}

          <Reveal delay={otherProjects.length * 60} className="divider-row">
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-wrap items-baseline gap-x-4 gap-y-2 py-5"
            >
              <span className="index-chip shrink-0">
                {String(otherProjects.length + 1).padStart(2, "0")}
              </span>
              <h3 className="text-base font-semibold text-foreground">
                More experiments on GitHub
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground sm:flex-1">
                WebSockets on Lambda, chat apps, measurement tools — ~550
                commits, all authored by me.
              </p>
              <span className="text-sm font-semibold text-accent transition-colors hover:text-accent-hover">
                GitHub ↗
              </span>
            </a>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
