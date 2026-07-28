import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DetailPageHeader from "@/components/DetailPageHeader";
import ImageGallery from "@/components/ImageGallery";
import { ArrowRightIcon } from "@/components/Icons";
import { internships } from "@/data/internships";

export function generateStaticParams() {
  return internships
    .filter((i) => i.published)
    .map((internship) => ({
      slug: internship.slug,
    }));
}

export default async function InternshipDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const internship = internships.find((i) => i.slug === slug);

  if (!internship || !internship.published) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <main>
        <DetailPageHeader
          title={internship.title}
          subtitle={internship.organisation}
          backHref="/internships"
          backLabel="All Internships"
          date={`${internship.startDate} — ${internship.endDate}`}
          location={internship.location}
          heroImage={internship.heroImage}
        />

        <div className="py-16 md:py-24 bg-white">
          <div className="max-w-4xl mx-auto px-6 space-y-12">
            {/* Overview */}
            <div>
              <h3 className="font-serif text-2xl font-bold text-ink mb-4">
                Overview
              </h3>
              <p className="text-ink-light leading-relaxed text-lg">
                {internship.overview}
              </p>
            </div>

            {/* Responsibilities */}
            {internship.responsibilities.length > 0 && (
              <div>
                <h3 className="font-serif text-2xl font-bold text-ink mb-4">
                  Responsibilities
                </h3>
                <ul className="space-y-2">
                  {internship.responsibilities.map((item, index) => (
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

            {/* Lessons Learned */}
            {internship.lessonsLearned.length > 0 && (
              <div>
                <h3 className="font-serif text-2xl font-bold text-ink mb-4">
                  Lessons Learned
                </h3>
                <ul className="space-y-2">
                  {internship.lessonsLearned.map((item, index) => (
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

            {/* Technologies */}
            {internship.technologies.length > 0 && (
              <div>
                <h3 className="font-serif text-2xl font-bold text-ink mb-4">
                  Technologies & Tools
                </h3>
                <div className="flex flex-wrap gap-2">
                  {internship.technologies.map((tech) => (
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

            {/* Image Gallery */}
            <ImageGallery images={internship.gallery} />

            {/* Navigation */}
            <div className="pt-8 border-t border-navy-100">
              <Link
                href="/internships"
                className="inline-flex items-center text-accent text-sm font-medium hover:underline"
              >
                <ArrowRightIcon className="w-4 h-4 mr-1 rotate-180" />
                Back to All Internships
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
