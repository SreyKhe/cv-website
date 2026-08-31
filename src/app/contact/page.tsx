import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${profile.name}.`,
};

export default function ContactPage() {
  return (
    <Container className="max-w-2xl py-16 sm:py-24">
      <SectionHeading eyebrow="Get in touch" title="Contact" />
      <p className="mb-10 text-lg leading-relaxed text-ink-700">
        Feel free to reach out — I&apos;m happy to connect about opportunities,
        collaborations, or questions about my work.
      </p>

      <ul className="divide-y divide-ink-100 rounded-xl border border-ink-100">
        {profile.social.map((link) => {
          const content = (
            <>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink-100 text-ink-700">
                <SocialIcon icon={link.icon} className="h-4 w-4" />
              </span>
              <span>
                <span className="block text-xs font-semibold uppercase tracking-wide text-ink-400">
                  {link.label}
                </span>
                <span className="block text-sm font-medium text-ink-900">
                  {link.value}
                </span>
              </span>
            </>
          );

          return (
            <li key={link.label}>
              {link.href ? (
                <a
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="flex items-center gap-4 px-5 py-4 transition-colors hover:bg-ink-50"
                >
                  {content}
                </a>
              ) : (
                <div className="flex items-center gap-4 px-5 py-4">{content}</div>
              )}
            </li>
          );
        })}
      </ul>
    </Container>
  );
}
