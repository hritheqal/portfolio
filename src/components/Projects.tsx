import { projects } from "@/data/portfolio";
import SectionHeader from "./SectionHeader";
import { GitHubIcon, ExternalLinkIcon } from "./Icons";

export default function Projects() {
  return (
    <section id="projects" className="bg-white px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeader title="Projects" />
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <div
              key={index}
              className="flex flex-col rounded-lg bg-slate-50 p-6 ring-1 ring-slate-200 transition-shadow hover:shadow-md"
            >
              <h3 className="text-lg font-bold text-navy-900">
                {project.name}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                {project.description}
              </p>
              <ul className="mt-4 space-y-1">
                {project.highlights.map((highlight, i) => (
                  <li
                    key={i}
                    className="flex gap-2 text-xs leading-relaxed text-slate-500"
                  >
                    <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-blue-600" />
                    {highlight}
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="mt-4 flex gap-3 border-t border-slate-200 pt-4">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 transition-colors hover:text-blue-600"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    Code
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 transition-colors hover:text-blue-600"
                  >
                    <ExternalLinkIcon className="h-4 w-4" />
                    Live
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
