import Link from "next/link";
import { ArrowRightIcon } from "./Icons";

interface ContentCardProps {
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  href: string;
  linkLabel?: string;
  tags?: string[];
}

export default function ContentCard({
  title,
  description,
  image,
  imageAlt,
  href,
  linkLabel = "Read More",
  tags,
}: ContentCardProps) {
  return (
    <Link href={href} className="group block">
      <article className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden h-full flex flex-col">
        {image ? (
          <div className="relative overflow-hidden aspect-[16/10]">
            <img
              src={image}
              alt={imageAlt || title}
              className="w-full h-full object-cover group-hover:scale-5 transition-transform duration-500"
            />
          </div>
        ) : (
          <div className="img-placeholder aspect-[16/10]">
            <span>No image available</span>
          </div>
        )}
        <div className="p-6 flex flex-col flex-1">
          <h3 className="font-serif text-xl font-bold text-ink group-hover:text-accent transition-colors">
            {title}
          </h3>
          <p className="mt-2 text-ink-light text-sm leading-relaxed flex-1">
            {description}
          </p>
          {tags && tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-2.5 py-1 bg-navy-50 text-navy-700 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
          <div className="mt-4 flex items-center text-accent text-sm font-medium">
            <span>{linkLabel}</span>
            <ArrowRightIcon className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </article>
    </Link>
  );
}
