import { personalInfo } from "@/data/portfolio";
import SectionHeader from "./SectionHeader";
import { LocationIcon, EmailIcon, PhoneIcon } from "./Icons";

export default function About() {
  return (
    <section id="about" className="bg-white px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <SectionHeader title="About Me" />
        <div className="space-y-6 text-lg leading-relaxed text-slate-600">
          <p>{personalInfo.summary}</p>
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-6 text-sm text-slate-500">
          <div className="flex items-center gap-2">
            <LocationIcon className="h-4 w-4 text-blue-600" />
            {personalInfo.location}
          </div>
          <div className="flex items-center gap-2">
            <EmailIcon className="h-4 w-4 text-blue-600" />
            {personalInfo.email}
          </div>
          <div className="flex items-center gap-2">
            <PhoneIcon className="h-4 w-4 text-blue-600" />
            {personalInfo.phone}
          </div>
        </div>
      </div>
    </section>
  );
}
