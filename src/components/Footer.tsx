import Link from "next/link";
import { profile, navLinks } from "@/data/profile";
import { GitHubIcon, LinkedInIcon, EmailIcon } from "./Icons";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-900 px-6 py-12">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <Link href="/" className="font-serif text-xl font-bold text-white">
            {profile.firstName}
            <span className="text-accent">.</span>
          </Link>
          <div className="flex gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-navy-400 transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="flex gap-4">
            {profile.github && (
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-navy-400 transition-colors hover:text-white"
                aria-label="GitHub"
              >
                <GitHubIcon className="w-5 h-5" />
              </a>
            )}
            {profile.linkedin && (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-navy-400 transition-colors hover:text-white"
                aria-label="LinkedIn"
              >
                <LinkedInIcon className="w-5 h-5" />
              </a>
            )}
            <a
              href={`mailto:${profile.email}`}
              className="text-navy-400 transition-colors hover:text-white"
              aria-label="Email"
            >
              <EmailIcon className="w-5 h-5" />
            </a>
          </div>
        </div>
        <div className="mt-8 border-t border-navy-700 pt-6 text-center text-sm text-navy-500">
          &copy; {currentYear} {profile.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
