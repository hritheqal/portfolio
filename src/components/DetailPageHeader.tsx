import Link from "next/link";
import { ArrowLeftIcon, CalendarIcon, LocationIcon } from "./Icons";

interface DetailPageHeaderProps {
  title: string;
  subtitle?: string;
  backHref: string;
  backLabel?: string;
  date?: string;
  location?: string;
  heroImage?: string;
}

export default function DetailPageHeader({
  title,
  subtitle,
  backHref,
  backLabel = "Back",
  date,
  location,
  heroImage,
}: DetailPageHeaderProps) {
  return (
    <div className="bg-navy-900 text-white pt-28 pb-16 md:pt-36 md:pb-20">
      <div className="max-w-4xl mx-auto px-6">
        <Link
          href={backHref}
          className="inline-flex items-center text-navy-300 hover:text-white transition-colors text-sm mb-8"
        >
          <ArrowLeftIcon className="w-4 h-4 mr-2" />
          {backLabel}
        </Link>

        <h1 className="font-serif text-3xl md:text-5xl font-bold tracking-tight">
          {title}
        </h1>

        {subtitle && (
          <p className="mt-3 text-navy-300 text-lg">{subtitle}</p>
        )}

        <div className="flex flex-wrap items-center gap-4 mt-6 text-sm text-navy-300">
          {date && (
            <span className="flex items-center gap-1.5">
              <CalendarIcon className="w-4 h-4" />
              {date}
            </span>
          )}
          {location && (
            <span className="flex items-center gap-1.5">
              <LocationIcon className="w-4 h-4" />
              {location}
            </span>
          )}
        </div>
      </div>

      {heroImage && (
        <div className="max-w-4xl mx-auto px-6 mt-10">
          <img
            src={heroImage}
            alt={title}
            className="w-full rounded-xl object-cover max-h-96"
          />
        </div>
      )}
    </div>
  );
}
