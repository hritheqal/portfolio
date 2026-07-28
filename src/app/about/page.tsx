import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DetailPageHeader from "@/components/DetailPageHeader";
import { profile } from "@/data/profile";
import { LocationIcon, EmailIcon, ArrowRightIcon } from "@/components/Icons";

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        <DetailPageHeader
          title="About Me"
          backHref="/"
          backLabel="Home"
        />

        <div className="py-16 md:py-24 bg-white">
          <div className="max-w-4xl mx-auto px-6">
            <div className="flex flex-wrap items-center gap-4 text-sm text-ink-light mb-8">
              <span className="flex items-center gap-1.5">
                <LocationIcon className="w-4 h-4" />
                {profile.location}
              </span>
              <span className="flex items-center gap-1.5">
                <EmailIcon className="w-4 h-4" />
                {profile.email}
              </span>
            </div>

            <div className="space-y-6 text-ink-light leading-relaxed text-lg">
              {profile.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {profile.aboutImages.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
                {profile.aboutImages.map((img, index) => (
                  <div key={index} className="rounded-xl overflow-hidden shadow-sm">
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="w-full h-48 object-cover"
                    />
                    {img.caption && (
                      <p className="p-3 text-sm text-ink-light text-center">
                        {img.caption}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}

            <div className="mt-12">
              <Link
                href="/resume"
                className="inline-flex items-center text-accent text-sm font-medium hover:underline"
              >
                View Full Resume
                <ArrowRightIcon className="w-4 h-4 ml-1" />
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
