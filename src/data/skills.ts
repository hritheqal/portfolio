/*
 * SKILLS DATA
 * ===========
 * This file contains all technical skills grouped by category.
 *
 * HOW TO ADD A SKILL CATEGORY:
 * 1. Copy one of the existing category objects in the `skillCategories` array.
 * 2. Paste it at the end of the array.
 * 3. Change the `category` name and add your skill items.
 *
 * HOW TO ADD A SKILL TO AN EXISTING CATEGORY:
 * 1. Find the category in the `skillCategories` array.
 * 2. Add a new object to its `items` array with name, description, and logo.
 *
 * HOW TO REPLACE A LOGO:
 * - Place your logo image in public/images/ (or use the skill name as filename).
 * - Update the `logo` path in the skill entry.
 * - If no logo is available, set logo to an empty string — a fallback will be shown.
 *
 * HOW TO HIDE A SKILL:
 * - Remove the entry from the `items` array, or add `published: false` if you
 *   want to keep it in the file but hide it from the site.
 */

export interface SkillItem {
  name: string;
  description: string;
  logo: string;
}

export interface SkillCategory {
  category: string;
  items: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: "Programming Languages",
    items: [
      {
        name: "Python",
        description:
          "Data analysis, automation, scripting, and backend development.",
        logo: "",
      },
      {
        name: "TypeScript",
        description:
          "Full-stack web development with React and Next.js.",
        logo: "",
      },
      {
        name: "C / C++",
        description:
          "Systems programming, embedded development, and performance optimization.",
        logo: "",
      },
      {
        name: "Java",
        description:
          "Object-oriented programming and enterprise application development.",
        logo: "",
      },
    ],
  },
  {
    category: "Frameworks & Libraries",
    items: [
      {
        name: "React",
        description:
          "Component-based UI development with hooks and state management.",
        logo: "",
      },
      {
        name: "Next.js",
        description:
          "Full-stack React framework with server-side rendering and API routes.",
        logo: "",
      },
      {
        name: "Node.js",
        description:
          "Server-side JavaScript for building REST APIs and real-time applications.",
        logo: "",
      },
      {
        name: "FastAPI",
        description:
          "High-performance Python web framework for building APIs.",
        logo: "",
      },
    ],
  },
  {
    category: "Cloud & Infrastructure",
    items: [
      {
        name: "AWS",
        description:
          "EC2, S3, Lambda, RDS, and cloud architecture fundamentals.",
        logo: "",
      },
      {
        name: "Docker",
        description:
          "Containerization for consistent development and deployment environments.",
        logo: "",
      },
      {
        name: "Git",
        description:
          "Version control, branching strategies, and collaborative development.",
        logo: "",
      },
      {
        name: "CI/CD",
        description:
          "Automated testing and deployment pipelines with GitHub Actions.",
        logo: "",
      },
    ],
  },
  {
    category: "Databases & Tools",
    items: [
      {
        name: "PostgreSQL",
        description:
          "Relational database design, queries, and optimization.",
        logo: "",
      },
      {
        name: "Redis",
        description:
          "In-memory data store for caching and real-time applications.",
        logo: "",
      },
      {
        name: "MongoDB",
        description:
          "NoSQL document database for flexible data models.",
        logo: "",
      },
      {
        name: "Linux",
        description:
          "Command-line proficiency, shell scripting, and system administration.",
        logo: "",
      },
    ],
  },
];
