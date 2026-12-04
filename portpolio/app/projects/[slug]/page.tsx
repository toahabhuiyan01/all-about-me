import { Suspense } from "react";
import type { Metadata } from "next";
import ProjectContent from "./project-content";
import { getProject, projects, siteUrl } from "@/lib/content";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };

  const url = `/projects/${project.slug}`;

  return {
    title: project.title,
    description: project.seoDescription,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url: siteUrl(url),
      title: project.title,
      description: project.seoDescription,
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.seoDescription,
    },
  };
}

/**
 * Static shell only: `params` is passed down unresolved and awaited inside
 * the Suspense boundary. Awaiting it at the top of this component would block
 * the shell, so the client would hydrate against HTML that doesn't match the
 * streamed content.
 */
export default function ProjectPage({ params }: ProjectPageProps) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl animate-pulse px-5 py-14">
          <div className="h-3 w-40 rounded bg-muted" />
          <div className="mt-6 h-10 w-2/3 rounded bg-muted" />
          <div className="mt-4 h-4 w-1/2 rounded bg-muted" />
          <div className="mt-8 aspect-[16/9] w-full rounded-md bg-muted" />
        </div>
      }
    >
      <ProjectContent params={params} />
    </Suspense>
  );
}
