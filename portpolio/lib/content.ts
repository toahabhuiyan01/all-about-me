import type { ExperienceCase, Profile, Project } from "@/lib/types";
import profileJson from "@/content/profile.json";
import projectsJson from "@/content/projects.json";
import experienceCasesJson from "@/content/experience-cases.json";

export const profile = profileJson as Profile;
export const projects = projectsJson.projects as Project[];
export const experienceCases = experienceCasesJson.cases as ExperienceCase[];

export const featuredProjects = projects.filter((p) => p.featured);
export const otherProjects = projects.filter((p) => !p.featured);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getExperienceCase(slug: string): ExperienceCase | undefined {
  return experienceCases.find((c) => c.slug === slug);
}

/** Timeline entry + its case study, paired for the experience section. */
export function getExperienceWithCases() {
  return profile.experience.map((entry) => ({
    entry,
    caseStudy: getExperienceCase(entry.slug),
  }));
}

/**
 * Absolute URL for the current deployment. Set NEXT_PUBLIC_SITE_URL in
 * production (e.g. https://toahabhuiyan.dev) — canonical tags, the sitemap,
 * and Open Graph tags all read it from here.
 */
export function siteUrl(path = ""): string {
  const base =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
    "http://localhost:3000";
  return `${base}${path}`;
}
