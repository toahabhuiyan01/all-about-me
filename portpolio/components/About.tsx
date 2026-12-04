import Section from "@/components/Section";
import Reveal from "@/components/Reveal";
import Panel from "@/components/Panel";
import { profile } from "@/lib/content";

const facts = [
  { label: "Location", value: profile.location },
  { label: "Open to", value: profile.openTo },
  { label: "Experience", value: `${profile.yearsExperience}+ years` },
  { label: "Focus", value: "TypeScript full-stack" },
];

export default function About() {
  return (
    <Section
      id="about"
      index={1}
      title="I own the whole path, from the schema to the screen."
      lead="What I bring to a team, in the terms a hiring manager cares about: scope, ownership, and what keeps working after I leave."
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <Reveal className="space-y-6">
            <p className="max-w-2xl text-xl leading-relaxed text-foreground">
              {profile.intro}
            </p>
            {profile.about.map((paragraph) => (
              <p
                key={paragraph}
                className="max-w-2xl leading-relaxed text-muted-foreground"
              >
                {paragraph}
              </p>
            ))}
            <p className="flex items-start gap-2.5 border-t border-border pt-6 text-sm font-medium text-foreground">
              <span
                aria-hidden="true"
                className="mt-1.5 size-2 shrink-0 rounded-full bg-accent"
              />
              {profile.availability}
            </p>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-5" delay={80}>
          <Panel title="Profile" meta="Spec">
            <dl>
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex items-baseline justify-between gap-6 border-b border-border px-5 py-3.5"
                >
                  <dt className="mono-label">{fact.label}</dt>
                  <dd className="text-sm font-medium text-foreground">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="border-t border-border bg-muted px-5 py-4">
              <p className="mono-label">Education</p>
              {profile.education.map((entry) => (
                <div key={entry.institution} className="mt-2.5">
                  <p className="text-sm font-semibold text-foreground">
                    {entry.degree}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {entry.institution}
                  </p>
                  <p className="mono-label mt-2">
                    {entry.dates} / {entry.detail}
                  </p>
                </div>
              ))}
            </div>

            {profile.certifications.length > 0 && (
              <div className="border-t border-border px-5 py-4">
                <p className="mono-label">Certifications</p>
                <ul className="mt-2.5 space-y-2">
                  {profile.certifications.map((cert) => (
                    <li key={cert.degree} className="text-sm">
                      <span className="font-medium text-foreground">
                        {cert.degree}
                      </span>
                      <span className="text-muted-foreground">
                        {" "}
                        — {cert.institution}, {cert.dates}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Panel>
        </Reveal>
      </div>
    </Section>
  );
}
