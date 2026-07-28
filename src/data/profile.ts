/*
 * PROFILE DATA
 * ============
 * This file contains all personal information displayed across the portfolio.
 *
 * HOW TO EDIT:
 * - Change your name, title, tagline: Edit the `profile` object below.
 * - Change social links: Update `linkedin`, `github`, `instagram`, `resumeUrl`.
 * - Change the about section text: Edit `aboutParagraphs` array.
 * - Replace profile images: Change the `src` values in `aboutImages` and `heroImage`.
 * - Update contact info: Edit `email` and `location`.
 */

export interface AboutImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface Profile {
  name: string;
  firstName: string;
  title: string;
  tagline: string;
  email: string;
  location: string;
  linkedin: string;
  github: string;
  instagram?: string;
  resumeUrl: string;
  summary: string;
  aboutParagraphs: string[];
  heroImage: string;
  aboutImages: AboutImage[];
}

export interface NavLink {
  label: string;
  href: string;
}

export const profile: Profile = {
  name: "John Doe",
  firstName: "John",
  title: "Software Engineer",
  tagline:
    "Building reliable systems and solving complex problems through clean code and thoughtful engineering.",
  email: "john.doe@example.com",
  location: "San Francisco, CA",
  linkedin: "https://linkedin.com/in/johndoe",
  github: "https://github.com/johndoe",
  instagram: "",
  resumeUrl: "/documents/resume.pdf",
  summary:
    "I'm a software engineer with a passion for building efficient, scalable systems. I enjoy working across the full stack, from designing backend architectures to crafting intuitive user interfaces. My approach combines technical rigor with a curiosity for how things work.",
  aboutParagraphs: [
    "I'm a software engineer working on building reliable, scalable systems. My background is in computer science, and I find genuine fascination in how software connects complex systems together — from distributed infrastructure to user-facing applications.",
    "I enjoy understanding complex systems, tracking down issues, and finding practical solutions that keep projects moving forward. Whether it's reviewing architecture decisions, debugging production issues, or building new features, I believe the best way to learn is by staying engaged and curious about how things actually work.",
    "When I'm not writing code, you'll find me exploring new technologies, contributing to open-source projects, or diving into technical articles about systems design and software architecture.",
  ],
  heroImage: "/images/profile/hero.jpg",
  aboutImages: [
    {
      src: "/images/profile/about-1.jpg",
      alt: "At a tech conference",
      caption: "Attending a tech meetup (2024)",
    },
    {
      src: "/images/profile/about-2.jpg",
      alt: "Working on a project",
      caption: "Collaborating on a team project",
    },
    {
      src: "/images/profile/about-3.jpg",
      alt: "Coding setup",
      caption: "My development workspace",
    },
  ],
};

/*
 * NAVIGATION LINKS
 * ----------------
 * These links appear in the navbar and footer.
 * To add a new nav link, append to this array.
 * To hide a link, remove it from the array or set `hidden: true`.
 */
export const navLinks: NavLink[] = [
  { label: "About", href: "/about" },
  { label: "Internships", href: "/internships" },
  { label: "Projects", href: "/projects" },
  { label: "Articles", href: "/articles" },
  { label: "Skills", href: "/skills" },
  { label: "Resume", href: "/resume" },
];
