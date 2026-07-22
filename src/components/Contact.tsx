import { personalInfo } from "@/data/portfolio";
import SectionHeader from "./SectionHeader";
import { EmailIcon, LinkedInIcon, GitHubIcon, PhoneIcon } from "./Icons";

export default function Contact() {
  return (
    <section id="contact" className="bg-white px-6 py-24">
      <div className="mx-auto max-w-2xl text-center">
        <SectionHeader
          title="Get in Touch"
          subtitle="I'm currently open to new opportunities. Feel free to reach out if you'd like to connect."
        />
        <div className="mt-8 flex flex-col items-center gap-6">
          <a
            href={`mailto:${personalInfo.email}`}
            className="inline-flex items-center gap-3 rounded-lg bg-blue-600 px-8 py-4 text-base font-semibold text-white transition-colors hover:bg-blue-700"
          >
            <EmailIcon className="h-5 w-5" />
            Send me an email
          </a>
          <div className="flex gap-6">
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-slate-600 transition-colors hover:text-blue-600"
            >
              <LinkedInIcon className="h-5 w-5" />
              LinkedIn
            </a>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-slate-600 transition-colors hover:text-blue-600"
            >
              <GitHubIcon className="h-5 w-5" />
              GitHub
            </a>
            <a
              href={`tel:${personalInfo.phone}`}
              className="flex items-center gap-2 text-sm text-slate-600 transition-colors hover:text-blue-600"
            >
              <PhoneIcon className="h-5 w-5" />
              Phone
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
