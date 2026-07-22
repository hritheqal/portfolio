import { education } from "@/data/portfolio";
import SectionHeader from "./SectionHeader";
import { GraduationIcon } from "./Icons";

export default function Education() {
  return (
    <section id="education" className="bg-white px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <SectionHeader title="Education" />
        <div className="space-y-8">
          {education.map((edu, index) => (
            <div
              key={index}
              className="rounded-lg bg-slate-50 p-6 ring-1 ring-slate-200"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white">
                  <GraduationIcon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-navy-900">
                    {edu.degree} in {edu.field}
                  </h3>
                  <p className="text-blue-600">{edu.institution}</p>
                  <p className="mt-1 text-sm text-slate-500">
                    {edu.startDate} &mdash; {edu.endDate}
                    {edu.gpa && <span> &bull; GPA: {edu.gpa}</span>}
                  </p>
                  {edu.highlights && edu.highlights.length > 0 && (
                    <ul className="mt-3 space-y-1">
                      {edu.highlights.map((highlight, i) => (
                        <li
                          key={i}
                          className="flex gap-3 text-sm leading-relaxed text-slate-600"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
