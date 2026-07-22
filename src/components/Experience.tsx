import { workExperience } from "@/data/portfolio";
import SectionHeader from "./SectionHeader";
import { BriefcaseIcon } from "./Icons";

export default function Experience() {
  return (
    <section id="experience" className="bg-slate-50 px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <SectionHeader title="Work Experience" />
        <div className="space-y-12">
          {workExperience.map((job, index) => (
            <div key={index} className="relative pl-8">
              <div className="absolute left-0 top-1 flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-white">
                <BriefcaseIcon className="h-4 w-4" />
              </div>
              {index < workExperience.length - 1 && (
                <div className="absolute left-3.5 top-9 h-full w-px bg-slate-300" />
              )}
              <div className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-slate-200">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-navy-900">
                      {job.role}
                    </h3>
                    <p className="text-blue-600">{job.company}</p>
                  </div>
                  <div className="text-right text-sm text-slate-500">
                    <p>
                      {job.startDate} &mdash; {job.endDate}
                    </p>
                    <p>{job.location}</p>
                  </div>
                </div>
                <ul className="mt-4 space-y-2">
                  {job.description.map((item, i) => (
                    <li
                      key={i}
                      className="flex gap-3 text-sm leading-relaxed text-slate-600"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
