import { personalInfo, navLinks } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon, EmailIcon } from "./Icons";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-900 px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <a href="#" className="text-xl font-bold text-white">
            {personalInfo.firstName}
            <span className="text-blue-400">.</span>
          </a>
          <div className="flex gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-slate-400 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="flex gap-4">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 transition-colors hover:text-white"
              aria-label="GitHub"
            >
              <GitHubIcon className="h-5 w-5" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 transition-colors hover:text-white"
              aria-label="LinkedIn"
            >
              <LinkedInIcon className="h-5 w-5" />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="text-slate-400 transition-colors hover:text-white"
              aria-label="Email"
            >
              <EmailIcon className="h-5 w-5" />
            </a>
          </div>
        </div>
        <div className="mt-8 border-t border-navy-700 pt-6 text-center text-sm text-slate-500">
          &copy; {currentYear} {personalInfo.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
