import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DetailPageHeader from "@/components/DetailPageHeader";
import InternshipCard from "@/components/InternshipCard";
import { internships } from "@/data/internships";

export default function InternshipsPage() {
  const published = internships.filter((i) => i.published);

  return (
    <>
      <Navbar />
      <main>
        <DetailPageHeader
          title="Internship Experience"
          subtitle="My time working on meaningful engineering projects."
          backHref="/"
          backLabel="Home"
        />

        <div className="py-16 md:py-24 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            {published.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {published.map((internship) => (
                  <InternshipCard
                    key={internship.slug}
                    internship={internship}
                  />
                ))}
              </div>
            ) : (
              <p className="text-ink-light text-center text-lg">
                Internship details coming soon.
              </p>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
