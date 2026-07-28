/*
 * ARTICLE DATA
 * ============
 * This file contains all articles and writing entries.
 *
 * HOW TO ADD AN ARTICLE:
 * 1. Copy one of the existing objects in the `articles` array below.
 * 2. Paste it at the end of the array (before the closing bracket).
 * 3. Change all the fields to match your article.
 * 4. Make sure the `slug` is unique and URL-friendly (lowercase, no spaces).
 * 5. Add your images to public/images/articles/
 *
 * HOW TO HIDE AN UNFINISHED ARTICLE:
 * - Set `published: false` on the entry to hide it from the site.
 *
 * HOW TO WRITE ARTICLE CONTENT:
 * - The `content` field is an array of strings. Each string is one paragraph.
 * - Write your article content as separate paragraphs in the array.
 * - Example: content: ["First paragraph text.", "Second paragraph text."]
 *
 * HOW TO ADD IMAGES TO AN ARTICLE:
 * - Place images in public/images/articles/
 * - Add entries to the `images` array with src and alt text.
 * - Images will be displayed in the article detail page.
 */

export interface ArticleImage {
  src: string;
  alt: string;
}

export interface Article {
  slug: string;
  title: string;
  publicationDate: string;
  category: string;
  summary: string;
  content: string[];
  images: ArticleImage[];
  externalUrl?: string;
  published: boolean;
}

export const articles: Article[] = [
  {
    slug: "understanding-rest-api-design",
    title: "Understanding REST API Design Principles",
    publicationDate: "March 15, 2024",
    category: "Software Engineering",
    summary:
      "A deep dive into the core principles of RESTful API design, covering resource modeling, HTTP methods, status codes, and best practices for scalable APIs.",
    content: [
      "REST (Representational State Transfer) is an architectural style for designing networked applications. Understanding its principles is essential for building APIs that are intuitive, maintainable, and scalable.",
      "The foundation of REST is the resource. Each resource is identified by a unique URI, and clients interact with resources using standard HTTP methods: GET for retrieval, POST for creation, PUT for updates, and DELETE for removal.",
      "Proper use of HTTP status codes is critical for client-side error handling. A well-designed API communicates clearly whether a request succeeded (200), a resource was created (201), or something went wrong (4xx or 5xx).",
      "Versioning your API from the start prevents breaking changes from affecting existing clients. Common approaches include URL path versioning (/v1/) and header-based versioning.",
    ],
    images: [],
    externalUrl: "",
    published: true,
  },
  {
    slug: "introduction-to-system-design",
    title: "An Introduction to System Design for Backend Engineers",
    publicationDate: "January 20, 2024",
    category: "Architecture",
    summary:
      "Breaking down the fundamentals of system design, from load balancing and caching to database sharding and microservices architecture.",
    content: [
      "System design is the process of defining the architecture, components, modules, interfaces, and data flow of a system to satisfy specified requirements. For backend engineers, it's a critical skill that separates senior engineers from juniors.",
      "At the heart of most distributed systems are a few key concepts: horizontal vs vertical scaling, load balancing, caching strategies, and database design. Understanding when to apply each is essential.",
      "Load balancers distribute incoming traffic across multiple servers, ensuring no single server becomes a bottleneck. Common algorithms include round-robin, least connections, and IP hash.",
      "Caching is one of the most effective ways to improve system performance. Whether using in-memory caches like Redis or CDN-level caching, reducing database hits dramatically improves response times.",
    ],
    images: [],
    published: true,
  },
];
