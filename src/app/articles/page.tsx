import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DetailPageHeader from "@/components/DetailPageHeader";
import ArticleCard from "@/components/ArticleCard";
import { articles } from "@/data/articles";

export default function ArticlesPage() {
  const published = articles.filter((a) => a.published);

  return (
    <>
      <Navbar />
      <main>
        <DetailPageHeader
          title="Articles & Writing"
          subtitle="Exploring ideas in engineering and technology through writing."
          backHref="/"
          backLabel="Home"
        />

        <div className="py-16 md:py-24 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            {published.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {published.map((article) => (
                  <ArticleCard key={article.slug} article={article} />
                ))}
              </div>
            ) : (
              <p className="text-ink-light text-center text-lg">
                Articles coming soon.
              </p>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
