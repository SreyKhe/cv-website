import Image from "next/image";
import { ExternalLink, Github } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import type { ProjectItem } from "@/data/profile";

export function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <Card className="flex flex-col gap-4">
      {project.image && (
        <div className="relative -mx-6 -mt-6 aspect-video overflow-hidden rounded-t-xl border-b border-ink-100 bg-ink-50">
          <Image
            src={project.image}
            alt={`Screenshot of ${project.name}`}
            fill
            unoptimized
            className="object-cover"
          />
        </div>
      )}

      <div>
        <h3 className="font-serif text-lg font-semibold text-ink-950">
          {project.name}
        </h3>
        {project.role && (
          <p className="text-sm font-medium text-accent-600">{project.role}</p>
        )}
      </div>

      <p className="text-sm leading-relaxed text-ink-700">{project.description}</p>

      <div className="flex flex-wrap gap-2">
        {project.technologies.map((tech) => (
          <Badge key={tech}>{tech}</Badge>
        ))}
      </div>

      {(project.githubUrl || project.demoUrl) && (
        <div className="mt-auto flex gap-4 pt-2 text-sm font-medium text-ink-700">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-ink-950"
            >
              <Github className="h-4 w-4" />
              Code
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-ink-950"
            >
              <ExternalLink className="h-4 w-4" />
              Live Demo
            </a>
          )}
        </div>
      )}
    </Card>
  );
}
