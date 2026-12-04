import type { Metadata } from "next";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import JsonLd from "@/components/JsonLd";
import { profile, siteUrl } from "@/lib/content";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteUrl("/")}#person`,
        name: profile.name,
        jobTitle: profile.title,
        url: siteUrl("/"),
        email: profile.links.email,
        telephone: profile.phone,
        address: {
          "@type": "PostalAddress",
          addressLocality: profile.location,
        },
        sameAs: [profile.links.github, profile.links.linkedin],
        knowsAbout: profile.skills.flatMap((group) => group.items),
        alumniOf: profile.education.map((entry) => ({
          "@type": "CollegeOrUniversity",
          name: entry.institution,
        })),
      },
      {
        "@type": "WebSite",
        url: siteUrl("/"),
        name: `${profile.name} — ${profile.title}`,
        description: profile.pitch,
        inLanguage: "en",
        author: { "@id": `${siteUrl("/")}#person` },
      },
    ],
  };

  return (
    <>
      <JsonLd data={personJsonLd} />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Contact />
    </>
  );
}
