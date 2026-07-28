import Link from "next/link";
import { ArrowRightIcon } from "./Icons";
import type { Internship } from "@/data/internships";

interface InternshipCardProps {
  internship: Internship;
  variant?: "featured" | "grid";
}

export default function InternshipCard({
  internship,
  variant = "grid",
}: InternshipCardProps) {
  if (variant === "featured") {
    return (
      <Link href={`/internships/${internship.slug}`} className="group block">
        <article className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden">
          {internship.heroImage ? (
            <div className="relative overflow-hidden aspect-[16/9]">
              <img
                src={internship.heroImage}
                alt={internship.title}
                className="w-full h-full object-cover group-hover:scale-5 transition-transform duration-500"
              />
            </div>
          ) : (
            <div className="img-placeholder aspect-[16/9]">
              <span>No image available</span>
            </div>
          )}
          <div className="p-6">
            <p className="text-sm text-accent font-medium">
              {internship.organisation}
            </p>
            <h3 className="font-serif text-xl font-bold text-ink mt-1 group-hover:text-accent transition-colors">
              {internship.title}
            </h3>
            <p className="mt-2 text-ink-light text-sm leading-relaxed">
              {internship.overview}
            </p>
            <div className="flex flex-wrap gap-2 mt-4">
              {internship.technologies.slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="text-xs px-2.5 py-1 bg-navy-50 text-navy-700 rounded-full"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="mt-4 flex items-center text-accent text-sm font-medium">
              <span>Read Full Story</span>
              <ArrowRightIcon className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </article>
      </Link>
    );
  }

  return (
    <Link href={`/internships/${internship.slug}`} className="group block">
      <article className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden h-full flex flex-col">
        {internship.heroImage ? (
          <div className="relative overflow-hidden aspect-[16/10]">
            <img
              src={internship.heroImage}
              alt={internship.title}
              className="w-full h-full object-cover group-hover:scale-5 transition-transform duration-500"
            />
          </div>
        ) : (
          <div className="img-placeholder aspect-[16/10]">
            <span>No image available</span>
          </div>
        )}
        <div className="p-6 flex flex-col flex-1">
          <p className="text-sm text-accent font-medium">
            {internship.organisation}
          </p>
          <h3 className="font-serif text-lg font-bold text-ink mt-1 group-hover:text-accent transition-colors">
            {internship.position}
          </h3>
          <p className="mt-2 text-ink-light text-sm leading-relaxed flex-1">
            {internship.overview}
          </p>
          <div className="mt-4 flex items-center text-accent text-sm font-medium">
            <span>View Experience</span>
            <ArrowRightIcon className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </article>
    </Link>
  );
}
