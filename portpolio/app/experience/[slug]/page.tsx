import { Suspense } from "react";
import type { Metadata } from "next";
import ExperienceContent from "./experience-content";
import {
  experienceCases,
  getExperienceCase,
  profile,
  siteUrl,
} from "@/lib/content";

interface ExperiencePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return experienceCases.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: ExperiencePageProps): Promise<Metadata> {
  const { slug } = await params;
  const caseStudy = getExperienceCase(slug);
  const entry = profile.experience.find((e) => e.slug === slug);
  if (!caseStudy || !entry) return { title: "Case study not found" };

  const url = `/experience/${slug}`;
  const title = `${entry.role} at ${entry.company}`;

  return {
    title,
    description: caseStudy.seoDescription,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url: siteUrl(url),
      title,
      description: caseStudy.seoDescription,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: caseStudy.seoDescription,
    },
  };
}

/**
 * Static shell only: `params` is passed down unresolved and awaited inside
 * the Suspense boundary. Awaiting it at the top of this component would block
 * the shell, so the client would hydrate against HTML that doesn't match the
 * streamed content.
 */
export default function ExperienceCasePage({ params }: ExperiencePageProps) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl animate-pulse px-5 py-14">
          <div className="h-3 w-44 rounded bg-muted" />
          <div className="mt-6 h-10 w-1/2 rounded bg-muted" />
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div className="h-20 rounded-md bg-muted" />
            <div className="h-20 rounded-md bg-muted" />
          </div>
        </div>
      }
    >
      <ExperienceContent params={params} />
    </Suspense>
  );
}
