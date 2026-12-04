import Section from "@/components/Section";
import Reveal from "@/components/Reveal";
import { profile } from "@/lib/content";

export default function Skills() {
  return (
    <Section
      id="skills"
      index={5}
      title="Grouped by where I actually use them."
      lead="Not a wall of logos. Each row names a layer of the stack and the tools I reach for there."
    >
      <div>
        {profile.skills.map((group, index) => (
          <Reveal key={group.category} delay={index * 50} className="divider-row">
            <div className="grid gap-3 py-5 lg:grid-cols-12 lg:gap-8">
              <div className="flex items-baseline gap-3 lg:col-span-4">
                <span className="index-chip shrink-0">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="text-base font-semibold text-foreground">
                  {group.category}
                </h3>
              </div>

              <div className="lg:col-span-8">
                <p className="text-sm italic leading-relaxed text-muted-foreground">
                  {group.note}
                </p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li key={item} className="chip">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}

        <Reveal delay={profile.skills.length * 50} className="divider-row">
          <div className="grid gap-3 py-5 lg:grid-cols-12 lg:gap-8">
            <div className="flex items-baseline gap-3 lg:col-span-4">
              <span className="index-chip shrink-0">
                {String(profile.skills.length + 1).padStart(2, "0")}
              </span>
              <h3 className="text-base font-semibold text-accent">
                Beyond the stack
              </h3>
            </div>
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground lg:col-span-8">
              ADRs and technical writing, observability dashboards, feature flags
              and RBAC, launch checklists, and the discipline to correct my own
              claims when the code says otherwise.
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
