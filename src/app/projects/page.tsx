import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DetailPageHeader from "@/components/DetailPageHeader";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export default function ProjectsPage() {
  const published = projects.filter((p) => p.published);

  return (
    <>
      <Navbar />
      <main>
        <DetailPageHeader
          title="Selected Projects"
          subtitle="Selected work from my studies and personal projects."
          backHref="/"
          backLabel="Home"
        />

        <div className="py-16 md:py-24 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            {published.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {published.map((project) => (
                  <ProjectCard key={project.slug} project={project} />
                ))}
              </div>
            ) : (
              <p className="text-ink-light text-center text-lg">
                Projects coming soon.
              </p>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
