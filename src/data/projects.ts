/*
 * PROJECT DATA
 * ============
 * This file contains all project entries displayed on the portfolio.
 *
 * HOW TO ADD A PROJECT:
 * 1. Copy one of the existing objects in the `projects` array below.
 * 2. Paste it at the end of the array (before the closing bracket).
 * 3. Change all the fields to match your project.
 * 4. Make sure the `slug` is unique and URL-friendly (lowercase, no spaces).
 * 5. Add your images to public/images/projects/
 *
 * HOW TO HIDE AN UNFINISHED PROJECT:
 * - Set `published: false` on the entry to hide it from the site.
 *
 * HOW TO REPLACE IMAGES:
 * - Place your images in public/images/projects/
 * - Update the `heroImage` path and any `gallery` entries.
 * - If you have no images, leave the arrays empty — a placeholder will be shown.
 *
 * HOW TO ADD EXTERNAL LINKS:
 * - Set `externalUrl` to your live demo URL.
 * - Set `githubUrl` to your GitHub repository URL.
 * - Leave either empty or undefined to hide that button.
 */

export interface Project {
  slug: string;
  title: string;
  year: string;
  overview: string;
  problem: string;
  approach: string;
  responsibilities: string[];
  technologies: string[];
  outcomes: string[];
  heroImage: string;
  gallery: { src: string; alt: string }[];
  externalUrl?: string;
  githubUrl?: string;
  published: boolean;
}

export const projects: Project[] = [
  {
    slug: "smart-energy-monitoring",
    title: "Smart Energy Monitoring System",
    year: "2024",
    overview:
      "A comprehensive energy monitoring system with real-time data visualization, alarm systems, and database integration for residential and small commercial applications.",
    problem:
      "Residential and small commercial buildings often lack accessible tools for monitoring energy consumption in real time, leading to inefficient usage and higher costs.",
    approach:
      "Designed and built a full-stack IoT solution using sensor nodes, a central gateway, and a web-based dashboard for real-time monitoring and historical analysis.",
    responsibilities: [
      "Designed sensor node hardware and firmware for energy data collection",
      "Built a web dashboard with real-time data visualization",
      "Implemented database storage and historical data analysis",
      "Developed alarm systems for abnormal consumption patterns",
    ],
    technologies: [
      "Raspberry Pi",
      "Python",
      "React",
      "InfluxDB",
      "MQTT",
      "D3.js",
    ],
    outcomes: [
      "Real-time energy monitoring with sub-second latency",
      "Historical data analysis and trend visualization",
      "Alert system for detecting anomalous consumption",
    ],
    heroImage: "/images/projects/project-1.jpg",
    gallery: [],
    githubUrl: "https://github.com/johndoe/smart-energy",
    published: true,
  },
  {
    slug: "autonomous-iot-robot",
    title: "Autonomous IoT Service Robot",
    year: "2023",
    overview:
      "An IoT-enabled service robot with autonomous navigation capabilities, built using Raspberry Pi, computer vision, and sensor fusion for indoor environments.",
    problem:
      "Indoor service robots need reliable navigation in dynamic environments without relying on external infrastructure like GPS.",
    approach:
      "Combined computer vision with ultrasonic sensor fusion to build a cost-effective autonomous navigation system on a Raspberry Pi platform.",
    responsibilities: [
      "Implemented computer vision pipeline for obstacle detection",
      "Integrated ultrasonic and IMU sensors for navigation",
      "Developed path planning algorithms in Python",
      "Built a remote monitoring interface over IoT protocols",
    ],
    technologies: [
      "Raspberry Pi",
      "Python",
      "OpenCV",
      "ROS",
      "TensorFlow",
      "C++",
    ],
    outcomes: [
      "Successfully navigated indoor environments autonomously",
      "Achieved real-time obstacle avoidance at 5 Hz",
      "Demonstrated IoT remote monitoring and control",
    ],
    heroImage: "/images/projects/project-2.jpg",
    gallery: [],
    githubUrl: "https://github.com/johndoe/iot-robot",
    published: true,
  },
];
