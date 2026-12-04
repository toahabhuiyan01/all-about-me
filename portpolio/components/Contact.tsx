import Section from "@/components/Section";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import Panel from "@/components/Panel";
import { profile } from "@/lib/content";

const channels = [
  {
    label: "Email",
    value: profile.email,
    href: profile.links.email,
  },
  {
    label: "LinkedIn",
    value: "toaha-bhuiyan",
    href: profile.links.linkedin,
  },
  {
    label: "GitHub",
    value: "toahabhuiyan01",
    href: profile.links.github,
  },
  {
    label: "Resume",
    value: "Download PDF",
    href: profile.links.resume,
  },
];

export default function Contact() {
  return (
    <Section
      id="contact"
      index={6}
      title="Tell me what you're building."
      lead="Fastest path is email. The form works too — it routes to the same inbox."
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-5">
          <p className="max-w-md text-lg leading-relaxed text-foreground">
            Hiring for a full-stack role, or need someone who can own a feature
            from schema to UI? Here is how to reach me.
          </p>

          <dl className="mt-8">
            {channels.map((channel) => (
              <div
                key={channel.label}
                className="divider-row flex items-baseline justify-between gap-6 py-3.5 first:border-t-0 first:pt-0"
              >
                <dt className="mono-label">{channel.label}</dt>
                <dd>
                  <a
                    href={channel.href}
                    target={
                      channel.href.startsWith("http") ? "_blank" : undefined
                    }
                    rel={
                      channel.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="text-sm font-medium text-foreground transition-colors hover:text-accent"
                  >
                    {channel.value}
                  </a>
                </dd>
              </div>
            ))}
          </dl>

          <p className="mt-8 flex items-start gap-2.5 border-t border-border pt-6 text-sm font-medium text-foreground">
            <span
              aria-hidden="true"
              className="mt-1.5 size-2 shrink-0 rounded-full bg-accent"
            />
            {profile.location} · {profile.availability}
          </p>
        </Reveal>

        <Reveal className="lg:col-span-7" delay={80}>
          <Panel
            titleAs="h3"
            title="Send a message"
            meta="Reply within a day"
            footer={
              <p className="mono-label">
                Spam-protected / honeypot + rate limit
              </p>
            }
          >
            <div className="p-6">
              <ContactForm />
            </div>
          </Panel>
        </Reveal>
      </div>
    </Section>
  );
}
