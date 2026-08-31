import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "About",
  description: `Learn more about ${profile.name} — education, skills, languages, and career goals.`,
};

export default function AboutPage() {
  return (
    <Container className="max-w-3xl py-16 sm:py-24">
      <SectionHeading eyebrow="About" title="Personal Introduction" />
      <div className="space-y-4 text-lg leading-relaxed text-ink-700">
        {profile.about.intro.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>

      <section className="mt-16">
        <SectionHeading eyebrow="Goals" title="Career Goals" />
        <p className="text-lg leading-relaxed text-ink-700">
          {profile.about.careerGoals}
        </p>
      </section>

      <section className="mt-16">
        <SectionHeading eyebrow="Background" title="Education" />
        <div className="space-y-6">
          {profile.education.map((edu) => (
            <div key={`${edu.degree}-${edu.institution}`}>
              <h3 className="font-serif text-lg font-semibold text-ink-950">
                {edu.degree}
              </h3>
              <p className="text-sm text-ink-500">
                {edu.institution}
                {edu.location ? ` · ${edu.location}` : ""} · {edu.startDate}
                {edu.endDate ? `–${edu.endDate}` : ""}
              </p>
              {edu.description && (
                <p className="mt-2 text-ink-700">{edu.description}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <SectionHeading eyebrow="Skills" title="Technical Skills" />
        <div className="space-y-5">
          {profile.skills.map((group) => (
            <div key={group.category}>
              <h3 className="mb-2 text-sm font-semibold text-ink-900">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <Badge key={item}>{item}</Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <SectionHeading eyebrow="Communication" title="Languages" />
        <ul className="flex flex-wrap gap-x-8 gap-y-2 text-ink-700">
          {profile.languages.map((lang) => (
            <li key={lang.name}>
              <span className="font-medium text-ink-950">{lang.name}</span>
              {" — "}
              {lang.proficiency}
            </li>
          ))}
        </ul>
      </section>

      {profile.about.otherInfo.length > 0 && (
        <section className="mt-16">
          <SectionHeading eyebrow="More" title="Other Relevant Information" />
          <ul className="list-disc space-y-2 pl-5 text-ink-700">
            {profile.about.otherInfo.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </section>
      )}
    </Container>
  );
}
