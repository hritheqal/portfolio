/*
 * INTERNSHIP DATA
 * ===============
 * This file contains all internship experience entries.
 *
 * HOW TO ADD AN INTERNSHIP:
 * 1. Copy one of the existing objects in the `internships` array below.
 * 2. Paste it at the end of the array (before the closing bracket).
 * 3. Change all the fields to match your internship.
 * 4. Make sure the `slug` is unique and URL-friendly (lowercase, no spaces).
 * 5. Add your images to public/images/internships/
 *
 * HOW TO HIDE AN UNFINISHED INTERNSHIP:
 * - Set `published: false` on the entry to hide it from the site.
 *
 * HOW TO REPLACE IMAGES:
 * - Place your images in public/images/internships/
 * - Update the `heroImage` path and any `gallery` entries.
 * - If you have no images, leave the arrays empty — a placeholder will be shown.
 */

export interface Internship {
  slug: string;
  title: string;
  organisation: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  overview: string;
  responsibilities: string[];
  lessonsLearned: string[];
  technologies: string[];
  heroImage: string;
  gallery: { src: string; alt: string }[];
  published: boolean;
}

export const internships: Internship[] = [
  {
    slug: "software-engineering-intern",
    title: "Software Engineering Intern",
    organisation: "[Company Name]",
    position: "Software Engineering Intern",
    location: "[City, Country]",
    startDate: "May 2024",
    endDate: "August 2024",
    overview:
      "An internship focused on developing and maintaining backend services for a high-traffic web application. Worked closely with the engineering team to improve system reliability and implement new features.",
    responsibilities: [
      "Developed and maintained RESTful API endpoints using Python and FastAPI",
      "Implemented automated testing pipelines, increasing code coverage by 30%",
      "Collaborated with senior engineers on system architecture decisions",
      "Participated in code reviews and contributed to engineering best practices",
      "Investigated and resolved production issues in a microservices environment",
    ],
    lessonsLearned: [
      "Gained hands-on experience with large-scale distributed systems",
      "Learned the importance of thorough testing and CI/CD practices",
      "Developed skills in collaborative software development workflows",
    ],
    technologies: ["Python", "FastAPI", "Docker", "PostgreSQL", "AWS", "Git"],
    heroImage: "/images/internships/hero-1.jpg",
    gallery: [],
    published: true,
  },
];
