/*
 * RESUME DATA
 * ===========
 * This file contains all resume entries: Education, Volunteer Experience, and Work Experience.
 *
 * HOW TO ADD AN EDUCATION ENTRY:
 * 1. Copy an existing object from the `education` array.
 * 2. Paste it and change all fields to match your education.
 * 3. Set `published: false` to hide an unfinished entry.
 *
 * HOW TO ADD A VOLUNTEER ENTRY:
 * 1. Copy an existing object from the `volunteer` array.
 * 2. Paste it and change all fields to match your volunteering experience.
 * 3. Set `published: false` to hide an unfinished entry.
 *
 * HOW TO ADD A WORK EXPERIENCE ENTRY:
 * 1. Copy an existing object from the `workExperience` array.
 * 2. Paste it and change all fields to match your work experience.
 * 3. Set `published: false` to hide an unfinished entry.
 *
 * HOW TO REORDER ENTRIES:
 * - Entries are displayed in the order they appear in the arrays.
 * - Move entries up or down in the array to change the display order.
 *
 * HOW TO CHANGE THE RESUME PDF:
 * - Place your resume PDF in public/documents/
 * - Update the `resumeUrl` in profile.ts to point to the new file.
 */

export interface EducationEntry {
  degree: string;
  field?: string;
  institution: string;
  location: string;
  startDate: string;
  endDate: string;
  gpa?: string;
  highlights?: string[];
  published: boolean;
}

export interface VolunteerEntry {
  role: string;
  organisation: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string[];
  published: boolean;
}

export interface WorkEntry {
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string[];
  published: boolean;
}

export const education: EducationEntry[] = [
  {
    degree: "Bachelor of Science",
    field: "Computer Science",
    institution: "[University Name]",
    location: "[City, State]",
    startDate: "2019",
    endDate: "2023",
    gpa: "",
    highlights: [
      "Relevant coursework: Data Structures, Algorithms, Operating Systems, Databases",
    ],
    published: true,
  },
];

export const volunteer: VolunteerEntry[] = [
  {
    role: "Workshop Facilitator",
    organisation: "[Organisation Name]",
    location: "[City, Country]",
    startDate: "March 2023",
    endDate: "September 2023",
    description: [
      "Led weekly coding workshops for undergraduate students",
      "Developed curriculum covering web development fundamentals",
      "Mentored a team of 15 students through a capstone project",
    ],
    published: true,
  },
];

export const workExperience: WorkEntry[] = [
  {
    role: "Software Engineer",
    company: "[Company Name]",
    location: "[City, State]",
    startDate: "2023",
    endDate: "Present",
    description: [
      "Design and maintain backend services for a high-traffic web application",
      "Implement automated testing pipelines and improve CI/CD workflows",
      "Collaborate with cross-functional teams on system architecture decisions",
      "Investigate and resolve production issues in a microservices environment",
    ],
    published: true,
  },
  {
    role: "Junior Software Engineer",
    company: "[Company Name]",
    location: "[City, State]",
    startDate: "2022",
    endDate: "2023",
    description: [
      "Developed RESTful APIs using Python and Flask",
      "Wrote unit and integration tests to ensure code quality",
      "Participated in agile ceremonies and code reviews",
      "Contributed to internal documentation and knowledge base",
    ],
    published: true,
  },
];
