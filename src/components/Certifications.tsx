import { certifications } from "@/data/portfolio";
import SectionHeader from "./SectionHeader";
import { AwardIcon, ExternalLinkIcon } from "./Icons";

export default function Certifications() {
  return (
    <section id="certifications" className="bg-slate-50 px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <SectionHeader title="Certifications" />
        <div className="grid gap-6 sm:grid-cols-2">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="flex items-start gap-4 rounded-lg bg-white p-6 shadow-sm ring-1 ring-slate-200"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white">
                <AwardIcon className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-bold text-navy-900">{cert.name}</h3>
                <p className="text-sm text-blue-600">{cert.issuer}</p>
                <p className="mt-1 text-sm text-slate-500">{cert.date}</p>
                {cert.url && cert.url !== "#" && (
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-slate-600 transition-colors hover:text-blue-600"
                  >
                    <ExternalLinkIcon className="h-3 w-3" />
                    Verify
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
