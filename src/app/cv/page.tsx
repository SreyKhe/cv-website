import type { Metadata } from "next";
import { Suspense } from "react";
import { Container } from "@/components/layout/Container";
import { PrintButton } from "@/components/ui/PrintButton";
import { AutoPrint } from "@/components/ui/AutoPrint";
import { CVSection } from "@/components/cv/CVSection";
import { EntryBlock } from "@/components/cv/EntryBlock";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { Phone } from "lucide-react";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "CV",
  description: `Professional CV / resume of ${profile.name} — ${profile.title}.`,
};

function formatRange(start: string, end?: string) {
  return end ? `${start} – ${end}` : start;
}

export default function CVPage() {
  const workExperience = profile.experience.filter((e) => e.type === "work");
  const internships = profile.experience.filter((e) => e.type === "internship");
  const linkedLinks = profile.social.filter((s) => s.href);

  return (
    <Container className="max-w-4xl py-10 sm:py-16">
      <Suspense fallback={null}>
        <AutoPrint />
      </Suspense>

      <div className="print:hidden mb-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-ink-500">
          This page is formatted for A4 printing — use the button to save it as a PDF.
        </p>
        <PrintButton />
      </div>

      <div className="a4-page">
        <header className="a4-section flex flex-wrap items-start justify-between gap-6 border-b border-ink-200 pb-6">
          <div>
            <h1 className="font-serif text-3xl font-bold text-ink-950">
              {profile.name}
            </h1>
            <p className="mt-1 text-base font-medium text-accent-700">
              {profile.title}
            </p>
          </div>
          <div className="space-y-1 text-sm text-ink-600">
            {profile.phone && (
              <div className="flex items-center justify-end gap-2">
                <span>{profile.phone}</span>
                <Phone className="h-3.5 w-3.5 text-ink-400" />
              </div>
            )}
            {linkedLinks.map((link) => (
              <div key={link.label} className="flex items-center justify-end gap-2">
                <span>{link.value}</span>
                <SocialIcon icon={link.icon} className="h-3.5 w-3.5 text-ink-400" />
              </div>
            ))}
          </div>
        </header>

        <CVSection title="Profile">
          <p className="text-sm leading-relaxed text-ink-700">{profile.tagline}</p>
        </CVSection>

        <CVSection title="Education">
          {profile.education.map((edu) => (
            <EntryBlock
              key={`${edu.degree}-${edu.institution}`}
              title={edu.degree}
              subtitle={`${edu.institution}${edu.location ? ` · ${edu.location}` : ""}`}
              meta={formatRange(edu.startDate, edu.endDate)}
              description={edu.description}
              bullets={edu.achievements}
            />
          ))}
        </CVSection>

        {workExperience.length > 0 && (
          <CVSection title="Work Experience">
            {workExperience.map((exp) => (
              <EntryBlock
                key={`${exp.role}-${exp.organization}`}
                title={exp.role}
                subtitle={`${exp.organization}${exp.location ? ` · ${exp.location}` : ""}`}
                meta={formatRange(exp.startDate, exp.endDate)}
                bullets={exp.bullets}
              />
            ))}
          </CVSection>
        )}

        {internships.length > 0 && (
          <CVSection title="Internship">
            {internships.map((exp) => (
              <EntryBlock
                key={`${exp.role}-${exp.organization}`}
                title={exp.role}
                subtitle={`${exp.organization}${exp.location ? ` · ${exp.location}` : ""}`}
                meta={formatRange(exp.startDate, exp.endDate)}
                bullets={exp.bullets}
              />
            ))}
          </CVSection>
        )}

        <CVSection title="Projects">
          {profile.projects.map((project) => (
            <EntryBlock
              key={project.name}
              title={project.name}
              subtitle={project.role}
              description={project.description}
              bullets={[
                `Technologies: ${project.technologies.join(", ")}`,
                ...(project.githubUrl ? [`GitHub: ${project.githubUrl}`] : []),
                ...(project.demoUrl ? [`Demo: ${project.demoUrl}`] : []),
              ]}
            />
          ))}
        </CVSection>

        <CVSection title="Technical Skills">
          <div className="space-y-3">
            {profile.skills.map((group) => (
              <div key={group.category} className="flex flex-wrap gap-x-2 gap-y-1 text-sm">
                <span className="font-semibold text-ink-950">{group.category}:</span>
                <span className="text-ink-700">{group.items.join(", ")}</span>
              </div>
            ))}
          </div>
        </CVSection>

        <CVSection title="Languages">
          <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-ink-700">
            {profile.languages.map((lang) => (
              <span key={lang.name}>
                <span className="font-semibold text-ink-950">{lang.name}</span> —{" "}
                {lang.proficiency}
              </span>
            ))}
          </div>
        </CVSection>

        {profile.certificates.length > 0 && (
          <CVSection title="Certificates & Achievements">
            <ul className="space-y-1.5 text-sm text-ink-700">
              {profile.certificates.map((cert) => (
                <li key={cert.title}>
                  <span className="font-semibold text-ink-950">{cert.title}</span>
                  {" — "}
                  {cert.issuer}
                  {cert.date ? ` (${cert.date})` : ""}
                </li>
              ))}
            </ul>
          </CVSection>
        )}
      </div>
    </Container>
  );
}
