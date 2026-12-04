import type { CSSProperties } from "react";
import Panel from "@/components/Panel";
import { profile, projects } from "@/lib/content";

const liveProducts = projects.filter((project) => project.links.live);

function delay(ms: number): CSSProperties {
  return { "--d": `${ms}ms` } as CSSProperties;
}

function hostOf(url: string): string {
  return new URL(url).host;
}

/**
 * Hero: name-led column on the left, and on the right a cross-section of the
 * stack I own, interface down to operations. That panel is the proof object
 * for the pitch ("from database to UI"). Server component, no client JS.
 */
export default function Hero() {
  const { hero } = profile;

  return (
    <section className="relative overflow-hidden border-b border-border">
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />

      <div className="relative mx-auto max-w-6xl px-5 pb-14 pt-14 sm:pb-20 sm:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
              <span className="mono-label flex items-center gap-2.5">
                <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
                Open to {profile.openTo} roles
              </span>
              <span className="mono-label">{profile.location}</span>
            </p>

            <h1 className="mt-6 text-5xl font-bold leading-[0.95] tracking-tight text-foreground sm:text-7xl lg:text-[5.5rem]">
              <span className="block">Toaha</span>{" "}
              <span className="block">Bhuiyan</span>
            </h1>

            <p className="mt-6 text-xl font-semibold text-accent sm:text-2xl">
              {profile.title}
            </p>
            <p className="mt-3 max-w-xl text-lg leading-relaxed text-muted-foreground">
              {profile.pitch}
            </p>

            <div className="mt-9 grid grid-cols-1 gap-3 sm:flex sm:flex-wrap sm:items-center">
              <a href="#projects" className="btn btn-primary group">
                View Projects
                <span
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-y-0.5"
                >
                  ↓
                </span>
              </a>
              <a href={profile.links.resume} className="btn btn-secondary">
                <svg
                  className="size-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 4v11m0 0l-4-4m4 4l4-4M5 20h14" />
                </svg>
                Download Resume
              </a>
              <a href="#contact" className="btn btn-ghost group">
                Contact
                <span
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-0.5"
                >
                  →
                </span>
              </a>
            </div>

            <ul
              role="list"
              className="mt-9 flex max-w-xl flex-wrap gap-x-6 gap-y-2 border-t border-border pt-5 text-sm"
            >
              <li>
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-muted-foreground transition-colors hover:text-accent"
                >
                  GitHub<span aria-hidden="true"> ↗</span>
                </a>
              </li>
              <li>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-muted-foreground transition-colors hover:text-accent"
                >
                  LinkedIn<span aria-hidden="true"> ↗</span>
                </a>
              </li>
              <li>
                <a
                  href={profile.links.email}
                  className="font-medium text-muted-foreground transition-colors hover:text-accent"
                >
                  {profile.email}
                </a>
              </li>
            </ul>
          </div>

          <section aria-labelledby="hero-stack-title" className="lg:col-span-5">
            <Panel
              title={hero.panelTitle}
              titleAs="h3"
              titleId="hero-stack-title"
              meta="UI → Ops"
              footer={
                <>
                  <span className="mono-label">In production</span>
                  <span className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                    {liveProducts.map((project) => (
                      <a
                        key={project.slug}
                        href={project.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-accent transition-colors hover:text-accent-hover"
                      >
                        {hostOf(project.links.live as string)}
                        <span aria-hidden="true"> ↗</span>
                      </a>
                    ))}
                  </span>
                </>
              }
            >
              <ol role="list" className="py-1">
                {hero.layers.map((layer, index) => {
                  const isLast = index === hero.layers.length - 1;
                  const rowDelay = 140 + index * 110;

                  return (
                    <li
                      key={layer.label}
                      className="hero-fade relative grid grid-cols-[1.75rem_1fr] gap-x-4 px-5 py-4"
                      style={delay(rowDelay)}
                    >
                      <span
                        aria-hidden="true"
                        className="index-chip relative z-10"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {!isLast && (
                        <span
                          aria-hidden="true"
                          className="hero-draw absolute -bottom-4 left-[calc(1.25rem+0.875rem-0.5px)] top-[2.75rem] w-px bg-border"
                          style={delay(rowDelay + 160)}
                        />
                      )}
                      <div>
                        <h4 className="text-sm font-semibold leading-7 text-foreground">
                          {layer.label}
                        </h4>
                        <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">
                          {layer.tech.join(", ")}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </Panel>
          </section>
        </div>

        <ul
          role="list"
          className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-border pt-8 sm:mt-16 lg:grid-cols-4"
        >
          {hero.stats.map((stat, index) => (
            <li
              key={stat.label}
              className="hero-rise lg:border-l lg:border-border lg:pl-6 lg:first:border-l-0 lg:first:pl-0"
              style={delay(420 + index * 90)}
            >
              <p className="text-3xl font-semibold tracking-tight text-foreground tabular-nums sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1.5 max-w-[16rem] text-sm leading-snug text-muted-foreground">
                {stat.label}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
