import Link from "next/link";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import InternshipCard from "@/components/InternshipCard";
import ProjectCard from "@/components/ProjectCard";
import ArticleCard from "@/components/ArticleCard";
import SkillsGrid from "@/components/SkillsGrid";
import ResumeTimeline from "@/components/ResumeTimeline";
import Footer from "@/components/Footer";
import { ArrowRightIcon, LocationIcon, EmailIcon } from "@/components/Icons";
import { profile } from "@/data/profile";
import { internships } from "@/data/internships";
import { projects } from "@/data/projects";
import { articles } from "@/data/articles";
import { skillCategories } from "@/data/skills";
import { education, volunteer, workExperience } from "@/data/resume";

export default function Home() {
  const publishedInternships = internships.filter((i) => i.published);
  const publishedProjects = projects.filter((p) => p.published);
  const publishedArticles = articles.filter((a) => a.published);
  const publishedEducation = education.filter((e) => e.published);
  const publishedVolunteer = volunteer.filter((v) => v.published);
  const publishedWork = workExperience.filter((w) => w.published);

  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <Hero />

        {/* About Me */}
        <section className="py-20 md:py-28 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <SectionHeading title="About Me" />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              <div>
                <p className="text-ink-light leading-relaxed text-lg">
                  {profile.summary}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-ink-light">
                  <span className="flex items-center gap-1.5">
                    <LocationIcon className="w-4 h-4" />
                    {profile.location}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <EmailIcon className="w-4 h-4" />
                    {profile.email}
                  </span>
                </div>
                <Link
                  href="/about"
                  className="mt-6 inline-flex items-center text-accent text-sm font-medium hover:underline"
                >
                  Read More
                  <ArrowRightIcon className="w-4 h-4 ml-1" />
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {profile.aboutImages.slice(0, 3).map((img, index) => (
                  <div
                    key={index}
                    className="rounded-xl overflow-hidden shadow-sm"
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="w-full h-48 object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Internship Experience */}
        <section className="py-20 md:py-28 bg-slate-light">
          <div className="max-w-6xl mx-auto px-6">
            <SectionHeading
              title="Internship Experience"
              subtitle="My time working on meaningful engineering projects."
            />
            {publishedInternships.length > 0 ? (
              <div className="max-w-2xl mx-auto">
                <InternshipCard
                  internship={publishedInternships[0]}
                  variant="featured"
                />
              </div>
            ) : (
              <p className="text-ink-light text-center">
                Internship details coming soon.
              </p>
            )}
            {publishedInternships.length > 1 && (
              <div className="mt-8 text-center">
                <Link
                  href="/internships"
                  className="inline-flex items-center text-accent text-sm font-medium hover:underline"
                >
                  View All Experiences
                  <ArrowRightIcon className="w-4 h-4 ml-1" />
                </Link>
              </div>
            )}
          </div>
        </section>

        {/* Selected Projects */}
        <section className="py-20 md:py-28 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <SectionHeading
              title="Selected Projects"
              subtitle="Selected work from my studies and personal projects."
            />
            {publishedProjects.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {publishedProjects.slice(0, 3).map((project) => (
                  <ProjectCard key={project.slug} project={project} />
                ))}
              </div>
            ) : (
              <p className="text-ink-light text-center">
                Projects coming soon.
              </p>
            )}
            {publishedProjects.length > 3 && (
              <div className="mt-8 text-center">
                <Link
                  href="/projects"
                  className="inline-flex items-center text-accent text-sm font-medium hover:underline"
                >
                  View All Projects
                  <ArrowRightIcon className="w-4 h-4 ml-1" />
                </Link>
              </div>
            )}
          </div>
        </section>

        {/* Articles & Writing */}
        <section className="py-20 md:py-28 bg-slate-light">
          <div className="max-w-6xl mx-auto px-6">
            <SectionHeading
              title="Articles & Writing"
              subtitle="Exploring ideas in engineering and technology through writing."
            />
            {publishedArticles.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {publishedArticles.slice(0, 3).map((article) => (
                  <ArticleCard key={article.slug} article={article} />
                ))}
              </div>
            ) : (
              <p className="text-ink-light text-center">
                Articles coming soon.
              </p>
            )}
            {publishedArticles.length > 3 && (
              <div className="mt-8 text-center">
                <Link
                  href="/articles"
                  className="inline-flex items-center text-accent text-sm font-medium hover:underline"
                >
                  Read All Articles
                  <ArrowRightIcon className="w-4 h-4 ml-1" />
                </Link>
              </div>
            )}
          </div>
        </section>

        {/* Technical Skills */}
        <section className="py-20 md:py-28 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <SectionHeading
              title="Technical Skills"
              subtitle="Tools and technologies I have worked with."
            />
            <SkillsGrid categories={skillCategories} />
            <div className="mt-8 text-center">
              <Link
                href="/skills"
                className="inline-flex items-center text-accent text-sm font-medium hover:underline"
              >
                View All Skills
                <ArrowRightIcon className="w-4 h-4 ml-1" />
              </Link>
            </div>
          </div>
        </section>

        {/* Resume */}
        <section className="py-20 md:py-28 bg-slate-light">
          <div className="max-w-4xl mx-auto px-6">
            <SectionHeading
              title="Resume"
              subtitle="My education, volunteer work, and professional experience."
              align="center"
            />

            <div className="text-center mb-12">
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent/90"
              >
                Download Full CV
              </a>
            </div>

            {publishedEducation.length > 0 && (
              <div className="mb-12">
                <h3 className="font-serif text-xl font-bold text-ink mb-6">
                  Education
                </h3>
                <ResumeTimeline
                  entries={publishedEducation.map((e) => ({
                    title: `${e.degree}${e.field ? ` in ${e.field}` : ""}`,
                    organisation: e.institution,
                    location: e.location,
                    startDate: e.startDate,
                    endDate: e.endDate,
                    highlights: e.highlights,
                  }))}
                  
                />
              </div>
            )}

            {publishedVolunteer.length > 0 && (
              <div className="mb-12">
                <h3 className="font-serif text-xl font-bold text-ink mb-6">
                  Volunteer Experience
                </h3>
                <ResumeTimeline
                  entries={publishedVolunteer.map((v) => ({
                    title: v.role,
                    organisation: v.organisation,
                    location: v.location,
                    startDate: v.startDate,
                    endDate: v.endDate,
                    description: v.description,
                  }))}
                  
                />
              </div>
            )}

            {publishedWork.length > 0 && (
              <div className="mb-12">
                <h3 className="font-serif text-xl font-bold text-ink mb-6">
                  Work Experience
                </h3>
                <ResumeTimeline
                  entries={publishedWork.map((w) => ({
                    title: w.role,
                    organisation: w.company,
                    location: w.location,
                    startDate: w.startDate,
                    endDate: w.endDate,
                    description: w.description,
                  }))}
                  
                />
              </div>
            )}

            <div className="text-center mt-8">
              <Link
                href="/resume"
                className="inline-flex items-center text-accent text-sm font-medium hover:underline"
              >
                View Full Resume
                <ArrowRightIcon className="w-4 h-4 ml-1" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
