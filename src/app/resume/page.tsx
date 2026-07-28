import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DetailPageHeader from "@/components/DetailPageHeader";
import ResumeTimeline from "@/components/ResumeTimeline";
import { profile } from "@/data/profile";
import { education, volunteer, workExperience } from "@/data/resume";

export default function ResumePage() {
  const publishedEducation = education.filter((e) => e.published);
  const publishedVolunteer = volunteer.filter((v) => v.published);
  const publishedWork = workExperience.filter((w) => w.published);

  return (
    <>
      <Navbar />
      <main>
        <DetailPageHeader
          title="Resume"
          subtitle="My education, volunteer work, and professional experience."
          backHref="/"
          backLabel="Home"
        />

        <div className="py-16 md:py-24 bg-white">
          <div className="max-w-4xl mx-auto px-6">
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
              <div className="mb-16">
                <h3 className="font-serif text-2xl font-bold text-ink mb-8">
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
              <div className="mb-16">
                <h3 className="font-serif text-2xl font-bold text-ink mb-8">
                  Outreach & Volunteering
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
              <div className="mb-16">
                <h3 className="font-serif text-2xl font-bold text-ink mb-8">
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
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
