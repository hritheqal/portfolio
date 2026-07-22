import { skills } from "@/data/portfolio";
import SectionHeader from "./SectionHeader";
import { CodeIcon } from "./Icons";

export default function Skills() {
  return (
    <section id="skills" className="bg-slate-50 px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <SectionHeader title="Technical Skills" />
        <div className="grid gap-8 sm:grid-cols-2">
          {skills.map((category) => (
            <div
              key={category.category}
              className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-slate-200"
            >
              <div className="mb-4 flex items-center gap-2">
                <CodeIcon className="h-5 w-5 text-blue-600" />
                <h3 className="font-bold text-navy-900">
                  {category.category}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700 transition-colors hover:bg-blue-50 hover:text-blue-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
