import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DetailPageHeader from "@/components/DetailPageHeader";
import SkillsGrid from "@/components/SkillsGrid";
import { skillCategories } from "@/data/skills";

export default function SkillsPage() {
  return (
    <>
      <Navbar />
      <main>
        <DetailPageHeader
          title="Technical Skills"
          subtitle="Tools and technologies I have worked with, continuously learning and improving."
          backHref="/"
          backLabel="Home"
        />

        <div className="py-16 md:py-24 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <SkillsGrid categories={skillCategories} />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
