import Link from "next/link";
import { ArrowRightIcon } from "./Icons";
import type { Article } from "@/data/articles";

interface ArticleCardProps {
  article: Article;
}

export default function ArticleCard({ article }: ArticleCardProps) {
  return (
    <Link href={`/articles/${article.slug}`} className="group block">
      <article className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden h-full flex flex-col">
        {article.images && article.images.length > 0 ? (
          <div className="relative overflow-hidden aspect-[16/10]">
            <img
              src={article.images[0].src}
              alt={article.images[0].alt}
              className="w-full h-full object-cover group-hover:scale-5 transition-transform duration-500"
            />
          </div>
        ) : (
          <div className="img-placeholder aspect-[16/10]">
            <span>No image available</span>
          </div>
        )}
        <div className="p-6 flex flex-col flex-1">
          <div className="flex items-center gap-2 text-sm text-ink-light">
            <span className="text-accent font-medium">{article.category}</span>
            <span>&middot;</span>
            <span>{article.publicationDate}</span>
          </div>
          <h3 className="font-serif text-lg font-bold text-ink mt-2 group-hover:text-accent transition-colors">
            {article.title}
          </h3>
          <p className="mt-2 text-ink-light text-sm leading-relaxed flex-1">
            {article.summary}
          </p>
          <div className="mt-4 flex items-center text-accent text-sm font-medium">
            <span>Read Article</span>
            <ArrowRightIcon className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </article>
    </Link>
  );
}
