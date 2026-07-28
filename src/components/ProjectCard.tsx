import Link from "next/link";
import { ArrowRightIcon, GitHubIcon, ExternalLinkIcon } from "./Icons";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link href={`/projects/${project.slug}`} className="group block">
      <article className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden h-full flex flex-col">
        {project.heroImage ? (
          <div className="relative overflow-hidden aspect-[16/10]">
            <img
              src={project.heroImage}
              alt={project.title}
              className="w-full h-full object-cover group-hover:scale-5 transition-transform duration-500"
            />
          </div>
        ) : (
          <div className="img-placeholder aspect-[16/10]">
            <span>No image available</span>
          </div>
        )}
        <div className="p-6 flex flex-col flex-1">
          <p className="text-sm text-ink-light">{project.year}</p>
          <h3 className="font-serif text-lg font-bold text-ink mt-1 group-hover:text-accent transition-colors">
            {project.title}
          </h3>
          <p className="mt-2 text-ink-light text-sm leading-relaxed flex-1">
            {project.overview}
          </p>
          <div className="flex flex-wrap gap-2 mt-4">
            {project.technologies.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="text-xs px-2.5 py-1 bg-navy-50 text-navy-700 rounded-full"
              >
                {tech}
              </span>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between">
            <div className="flex items-center text-accent text-sm font-medium">
              <span>View Project</span>
              <ArrowRightIcon className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </div>
            <div className="flex items-center gap-3">
              {project.githubUrl && (
                <span className="text-ink-light hover:text-ink transition-colors">
                  <GitHubIcon className="w-4 h-4" />
                </span>
              )}
              {project.externalUrl && (
                <span className="text-ink-light hover:text-ink transition-colors">
                  <ExternalLinkIcon className="w-4 h-4" />
                </span>
              )}
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}
