import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DetailPageHeader from "@/components/DetailPageHeader";
import ImageGallery from "@/components/ImageGallery";
import { ArrowRightIcon, ExternalLinkIcon } from "@/components/Icons";
import { articles } from "@/data/articles";

export function generateStaticParams() {
  return articles
    .filter((a) => a.published)
    .map((article) => ({
      slug: article.slug,
    }));
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);

  if (!article || !article.published) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <main>
        <DetailPageHeader
          title={article.title}
          backHref="/articles"
          backLabel="All Articles"
          date={article.publicationDate}
          subtitle={article.category}
          heroImage={
            article.images && article.images.length > 0
              ? article.images[0].src
              : undefined
          }
        />

        <div className="py-16 md:py-24 bg-white">
          <div className="max-w-3xl mx-auto px-6 space-y-8">
            {/* Summary */}
            <p className="text-ink-light leading-relaxed text-lg italic border-l-2 border-accent pl-6">
              {article.summary}
            </p>

            {/* Content */}
            <div className="space-y-6 text-ink-light leading-relaxed text-lg">
              {article.content.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Images */}
            {article.images && article.images.length > 1 && (
              <ImageGallery images={article.images.slice(1)} />
            )}

            {/* External Link */}
            {article.externalUrl && (
              <div className="pt-4">
                <a
                  href={article.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-accent text-sm font-medium hover:underline"
                >
                  <ExternalLinkIcon className="w-4 h-4" />
                  Read Original Article
                </a>
              </div>
            )}

            {/* Navigation */}
            <div className="pt-8 border-t border-navy-100">
              <Link
                href="/articles"
                className="inline-flex items-center text-accent text-sm font-medium hover:underline"
              >
                <ArrowRightIcon className="w-4 h-4 mr-1 rotate-180" />
                Back to All Articles
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
