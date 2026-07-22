export interface NavLink {
  label: string;
  href: string;
}

export interface PersonalInfo {
  name: string;
  firstName: string;
  title: string;
  tagline: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  resumeUrl: string;
  summary: string;
}

export interface WorkExperience {
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string[];
}

export interface Project {
  name: string;
  description: string;
  techStack: string[];
  highlights: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface Education {
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  gpa?: string;
  highlights?: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
  url?: string;
}

export const personalInfo: PersonalInfo = {
  name: "John Doe",
  firstName: "John",
  title: "Software Engineer",
  tagline:
    "Building reliable, scalable systems and solving complex engineering problems.",
  email: "john.doe@example.com",
  phone: "+1 (555) 123-4567",
  location: "San Francisco, CA",
  linkedin: "https://linkedin.com/in/johndoe",
  github: "https://github.com/johndoe",
  resumeUrl: "/documents/resume.pdf",
  summary:
    "Software engineer with experience designing and building backend services, cloud infrastructure, and full-stack applications. Passionate about writing clean, maintainable code and delivering solutions that scale. Skilled in distributed systems, API design, and modern development practices.",
};

export const navLinks: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const workExperience: WorkExperience[] = [
  {
    company: "[Company Name]",
    role: "Software Engineer",
    location: "San Francisco, CA",
    startDate: "Jan 2023",
    endDate: "Present",
    description: [
      "Designed and developed RESTful APIs serving thousands of requests per second with high availability.",
      "Built and maintained microservices using containerized deployments on cloud infrastructure.",
      "Collaborated with cross-functional teams to deliver features on schedule while maintaining code quality.",
      "Implemented automated testing strategies that improved code coverage and reduced production incidents.",
    ],
  },
  {
    company: "[Company Name]",
    role: "Junior Software Engineer",
    location: "San Francisco, CA",
    startDate: "Jun 2021",
    endDate: "Dec 2022",
    description: [
      "Developed and maintained internal tooling that improved team productivity and reduced manual processes.",
      "Participated in code reviews and contributed to engineering best practices documentation.",
      "Resolved production issues and optimized database queries for improved application performance.",
      "Contributed to migration of legacy systems to a modern cloud-native architecture.",
    ],
  },
];

export const projects: Project[] = [
  {
    name: "[Project Name]",
    description:
      "A distributed task scheduling system that processes background jobs with retry logic and priority queues.",
    techStack: ["TypeScript", "Node.js", "Redis", "Docker", "PostgreSQL"],
    highlights: [
      "Handles thousands of jobs daily with configurable retry strategies.",
      "Includes a monitoring dashboard for real-time job status visibility.",
      "Deployed on cloud infrastructure with automated CI/CD pipeline.",
    ],
    githubUrl: "https://github.com/johndoe/project-name",
  },
  {
    name: "[Project Name]",
    description:
      "A full-stack web application for managing and tracking engineering team workflows and sprint planning.",
    techStack: ["React", "TypeScript", "Python", "FastAPI", "MongoDB"],
    highlights: [
      "Real-time updates using WebSocket connections for live collaboration.",
      "Role-based access control with secure authentication.",
      "Responsive design supporting desktop and mobile browsers.",
    ],
    githubUrl: "https://github.com/johndoe/project-name",
  },
  {
    name: "[Project Name]",
    description:
      "An open-source CLI tool for automating infrastructure provisioning and configuration management.",
    techStack: ["Go", "Terraform", "YAML", "GitHub Actions"],
    highlights: [
      "Simplifies multi-environment infrastructure setup into a single command.",
      "Extensible plugin architecture for custom provider support.",
      "Published as a reusable package with comprehensive documentation.",
    ],
    githubUrl: "https://github.com/johndoe/project-name",
  },
];

export const skills: SkillCategory[] = [
  {
    category: "Languages",
    skills: ["TypeScript", "JavaScript", "Python", "Go", "SQL", "HTML/CSS"],
  },
  {
    category: "Frameworks & Libraries",
    skills: ["React", "Next.js", "Node.js", "FastAPI", "Express", "Tailwind CSS"],
  },
  {
    category: "Cloud & Infrastructure",
    skills: ["AWS", "Docker", "Kubernetes", "Terraform", "CI/CD", "Linux"],
  },
  {
    category: "Databases & Tools",
    skills: ["PostgreSQL", "MongoDB", "Redis", "Git", "GitHub Actions", "Jira"],
  },
];

export const education: Education[] = [
  {
    institution: "[University Name]",
    degree: "Bachelor of Science",
    field: "Computer Science",
    startDate: "2017",
    endDate: "2021",
    highlights: [
      "Relevant coursework: Data Structures, Algorithms, Operating Systems, Databases, Computer Networks.",
    ],
  },
];

export const certifications: Certification[] = [
  {
    name: "[Certification Name]",
    issuer: "[Issuing Organization]",
    date: "2023",
    url: "#",
  },
  {
    name: "[Certification Name]",
    issuer: "[Issuing Organization]",
    date: "2022",
    url: "#",
  },
];
