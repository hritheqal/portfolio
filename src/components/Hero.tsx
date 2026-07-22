import { personalInfo } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon, DownloadIcon, EmailIcon } from "./Icons";

export default function Hero() {
  return (
    <section className="flex min-h-screen items-center bg-navy-900 px-6">
      <div className="mx-auto max-w-6xl py-20">
        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-blue-400">
          {personalInfo.title}
        </p>
        <h1 className="text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
          Hi, I&apos;m{" "}
          <span className="text-blue-400">{personalInfo.name}</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl">
          {personalInfo.tagline}
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
          >
            <EmailIcon className="h-4 w-4" />
            Get in Touch
          </a>
          <a
            href={personalInfo.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-slate-400 hover:bg-navy-800"
          >
            <DownloadIcon className="h-4 w-4" />
            Resume
          </a>
        </div>

        <div className="mt-12 flex gap-5">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 transition-colors hover:text-white"
            aria-label="GitHub"
          >
            <GitHubIcon className="h-6 w-6" />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 transition-colors hover:text-white"
            aria-label="LinkedIn"
          >
            <LinkedInIcon className="h-6 w-6" />
          </a>
        </div>
      </div>
    </section>
  );
}
