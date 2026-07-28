import type { SkillCategory } from "@/data/skills";

interface SkillsGridProps {
  categories: SkillCategory[];
}

export default function SkillsGrid({ categories }: SkillsGridProps) {
  return (
    <div className="space-y-12">
      {categories.map((cat) => (
        <div key={cat.category}>
          <h3 className="font-serif text-xl font-bold text-ink mb-6">
            {cat.category}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {cat.items.map((skill) => (
              <div
                key={skill.name}
                className="flex items-start gap-3 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow"
              >
                {skill.logo ? (
                  <img
                    src={skill.logo}
                    alt={skill.name}
                    className="w-10 h-10 rounded-lg object-contain flex-shrink-0"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-lg bg-navy-50 flex items-center justify-center flex-shrink-0">
                    <span className="text-navy-600 font-bold text-sm">
                      {skill.name.charAt(0)}
                    </span>
                  </div>
                )}
                <div>
                  <p className="font-medium text-ink text-sm">{skill.name}</p>
                  <p className="text-ink-light text-xs mt-0.5 leading-relaxed">
                    {skill.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
