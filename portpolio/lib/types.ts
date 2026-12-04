export type ProjectStatus = "live" | "pre-launch" | "unfinished";
export type ProjectType = "launch" | "hobby";

export interface Project {
  slug: string;
  title: string;
  shortTitle: string;
  type: ProjectType;
  status: ProjectStatus;
  featured: boolean;
  dateRange: string;
  oneLiner: string;
  problem: string;
  approach: string[];
  architecture: string;
  challenge: string;
  outcome: string;
  /** One-line result for the résumé, which is terser than the case study. */
  resumeLine?: string;
  techStack: string[];
  links: { live?: string; repo?: string };
  image: string;
  seoDescription: string;
}

export interface ExperienceEntry {
  company: string;
  role: string;
  location: string;
  start: string;
  end: string | null;
  dates: string;
  /** Matches a slug in content/experience-cases.json; enables the case-study link. */
  slug: string;
  bullets: string[];
}

export interface ProblemSolved {
  title: string;
  issue: string;
  approach: string;
  impact: string;
}

export interface ShippedGroup {
  product: string;
  summary: string;
  items: string[];
}

export interface ShippedProject {
  name: string;
  description: string;
  repo?: string;
}

/** One case study per role — the all-in-one story behind a timeline entry. */
export interface ExperienceCase {
  slug: string;
  seoDescription: string;
  overview: string;
  /** Headline outcomes, shown as a stat row under the header. */
  outcomes: string[];
  problemsSolved: ProblemSolved[];
  shipped: ShippedGroup[];
  projects: ShippedProject[];
  improvements: string[];
  tech: string[];
}

export interface EducationEntry {
  institution: string;
  degree: string;
  dates: string;
  detail: string;
}

export interface SkillGroup {
  category: string;
  note: string;
  items: string[];
}

export interface HeroLayer {
  label: string;
  tech: string[];
}

export interface HeroStat {
  value: string;
  label: string;
}

/** Content for the hero's stack panel and facts strip. */
export interface HeroContent {
  panelTitle: string;
  /** Listed top (interface) to bottom (infrastructure). */
  layers: HeroLayer[];
  stats: HeroStat[];
}

export interface Profile {
  name: string;
  title: string;
  location: string;
  openTo: string;
  yearsExperience: number;
  pitch: string;
  intro: string;
  about: string[];
  availability: string;
  email: string;
  phone: string;
  links: {
    github: string;
    linkedin: string;
    email: string;
    resume: string;
  };
  hero: HeroContent;
  experience: ExperienceEntry[];
  education: EducationEntry[];
  certifications: EducationEntry[];
  skills: SkillGroup[];
}
