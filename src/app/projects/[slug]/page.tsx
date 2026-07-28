import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DetailPageHeader from "@/components/DetailPageHeader";
import ImageGallery from "@/components/ImageGallery";
import { ArrowRightIcon, GitHubIcon, ExternalLinkIcon } from "@/components/Icons";
import { projects } from "@/data/projects";

export function generateStaticParams() {
  return projects
    .filter((p) => p.published)
    .map((project) => ({
      slug: project.slug,
    }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project || !project.published) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <main>
        <DetailPageHeader
          title={project.title}
          backHref="/projects"
          backLabel="All Projects"
          date={project.year}
          heroImage={project.heroImage}
        />

        <div className="py-16 md:py-24 bg-white">
          <div className="max-w-4xl mx-auto px-6 space-y-12">
            {/* Links */}
            {(project.githubUrl || project.externalUrl) && (
              <div className="flex gap-4">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-navy-200 px-4 py-2 text-sm font-medium text-ink hover:bg-navy-50 transition-colors"
                  >
                    <GitHubIcon className="w-4 h-4" />
                    GitHub
                  </a>
                )}
                {project.externalUrl && (
                  <a
                    href={project.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent/90 transition-colors"
                  >
                    <ExternalLinkIcon className="w-4 h-4" />
                    Live Demo
                  </a>
                )}
              </div>
            )}

            {/* Overview */}
            <div>
              <h3 className="font-serif text-2xl font-bold text-ink mb-4">
                Overview
              </h3>
              <p className="text-ink-light leading-relaxed text-lg">
                {project.overview}
              </p>
            </div>

            {/* Problem */}
            <div>
              <h3 className="font-serif text-2xl font-bold text-ink mb-4">
                Problem
              </h3>
              <p className="text-ink-light leading-relaxed text-lg">
                {project.problem}
              </p>
            </div>

            {/* Approach */}
            <div>
              <h3 className="font-serif text-2xl font-bold text-ink mb-4">
                Approach
              </h3>
              <p className="text-ink-light leading-relaxed text-lg">
                {project.approach}
              </p>
            </div>

            {/* Responsibilities */}
            {project.responsibilities.length > 0 && (
              <div>
                <h3 className="font-serif text-2xl font-bold text-ink mb-4">
                  Responsibilities
                </h3>
                <ul className="space-y-2">
                  {project.responsibilities.map((item, index) => (
                    <li
                      key={index}
                      className="text-ink-light leading-relaxed flex items-start"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-navy-400 mt-2 mr-3 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Technologies */}
            {project.technologies.length > 0 && (
              <div>
                <h3 className="font-serif text-2xl font-bold text-ink mb-4">
                  Technologies
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-sm px-3 py-1.5 bg-navy-50 text-navy-700 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Outcomes */}
            {project.outcomes.length > 0 && (
              <div>
                <h3 className="font-serif text-2xl font-bold text-ink mb-4">
                  Outcomes
                </h3>
                <ul className="space-y-2">
                  {project.outcomes.map((item, index) => (
                    <li
                      key={index}
                      className="text-ink-light leading-relaxed flex items-start"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 mr-3 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Image Gallery */}
            <ImageGallery images={project.gallery} />

            {/* Navigation */}
            <div className="pt-8 border-t border-navy-100">
              <Link
                href="/projects"
                className="inline-flex items-center text-accent text-sm font-medium hover:underline"
              >
                <ArrowRightIcon className="w-4 h-4 mr-1 rotate-180" />
                Back to All Projects
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
