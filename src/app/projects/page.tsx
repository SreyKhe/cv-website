import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Projects",
  description: `Selected projects by ${profile.name}.`,
};

export default function ProjectsPage() {
  return (
    <Container className="max-w-5xl py-16 sm:py-24">
      <SectionHeading eyebrow="Work" title="Projects" />
      <div className="grid gap-6 sm:grid-cols-2">
        {profile.projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </Container>
  );
}
