import { profile } from "@/lib/content";

/** Evaluated once at build time and cached, so prerendering stays stable. */
async function currentYear(): Promise<number> {
  "use cache";
  return new Date().getFullYear();
}

export default async function Footer() {
  const year = await currentYear();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="mono-label">
          © {year} {profile.name} / {profile.title} / {profile.location}
        </p>
        <div className="flex gap-5">
          {[
            { label: "GitHub", href: profile.links.github },
            { label: "LinkedIn", href: profile.links.linkedin },
            { label: "Email", href: profile.links.email },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="mono-label transition-colors hover:text-accent"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
