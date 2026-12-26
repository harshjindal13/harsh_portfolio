/**
 * Portfolio Configuration
 *
 * Edit this file to update your portfolio information.
 * The website will automatically reflect the changes.
 */

export const siteConfig = {
  name: "Harsh Jindal",
  initials: "HJ",
  title: "Harsh Jindal",
  description:
    "Harsh Jindal - Full-Stack Developer and Computer Science student building web apps with the MERN stack and Next.js, exploring LLMs, RAG and AI Agents.",
  tagline: "Full-Stack Developer • LLMs, RAG & AI Agents",
  about:
    "I build scalable web apps with the MERN stack and Next.js, with secure REST APIs and Docker. I'm exploring LLMs, RAG and AI Agents, wiring LLM APIs into smart, prompt-driven features using LangChain, pgvector and Ollama.",
  resumeLink:
    "https://drive.google.com/file/d/1iBs92xiLx91MNOP13ZWK2yL1SA5gBQId/view?usp=sharing",
};

export const contactInfo = {
  email: "harshjindal955@gmail.com",
};

export const socialLinks = [
  {
    platform: "github",
    url: "https://github.com/harshjindal13",
    icon: "fab fa-github",
    label: "GitHub",
  },
  {
    platform: "linkedin",
    url: "https://www.linkedin.com/in/harshjindal13",
    icon: "fab fa-linkedin-in",
    label: "LinkedIn",
  },
  {
    platform: "email",
    url: "mailto:harshjindal955@gmail.com",
    icon: "fas fa-envelope",
    label: "Email",
  },
];

// Add entries to show them in the bottom dock, for example:
// { platform: "LeetCode", rating: "150+ solved", url: "https://leetcode.com/u/<username>/" }
export const codingProfiles = [];

export const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#achievements", label: "Achievements" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export const aboutStats = [
  { number: "150+", label: "DSA Problems on LeetCode" },
  { number: "3", label: "Featured Projects" },
];

export const education = [
  {
    institution: "Chandigarh Group of Colleges",
    degree: "B.Tech in Computer Science Engineering",
    duration: "2023 – 2027 • CGPA 7.62/10",
  },
  {
    institution: "Sarti Devi Raja Ram Public School",
    degree: "Intermediate (CBSE)",
    duration: "2021 – 2022 • 77.6%",
  },
];

export const experiences = [
  {
    company: "IBM PBEL",
    role: "Backend Intern",
    duration: "May 2025 – Aug 2025",
    type: "Remote",
    tech: "REST APIs • Databases • Git",
    points: [
      "Developed backend REST APIs and business logic for an industry-guided project, applying enterprise-grade development practices",
      "Worked on database schemas and query handling to keep project data consistent, reliable, and easy to retrieve",
      "Collaborated with teammates to integrate APIs, debug issues, and deliver features using Git-based workflows and code reviews",
    ],
  },
];

// Add githubLink / liveLink to a project to show its icon links.
export const projects = [
  {
    title: "Kernelcode",
    githubLink: "https://github.com/harshjindal13/Kernelcode",
    description:
      "LLM-powered autonomous coding agent with a unified streaming interface for Gemini and Groq. Reads files and runs commands through filesystem and shell tools, with a read–act loop, session persistence, and context compaction that cuts tokens by 35%. A provider-agnostic layer swaps LLM providers without changing agent logic.",
    tech: ["TypeScript", "Node.js", "Gemini", "Groq", "Agentic AI"],
  },
  {
    title: "BrainDock",
    githubLink: "https://github.com/harshjindal13/braindock",
    liveLink: "https://braindock.harshjindal.dev",
    description:
      "Content app to save, organize, and share links from YouTube and X. JWT authentication with password hashing protects private content, 12+ REST API endpoints handle creation, retrieval and sharing, and saved links load in under 200 ms.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Node.js", "Express.js", "MongoDB"],
  },
  {
    title: "Fellowdraw",
    githubLink: "https://github.com/harshjindal13/Fellowdraw",
    description:
      "Real-time collaborative drawing app, currently in development. A room-based WebSocket architecture broadcasts draw events to keep every participant's canvas in sync, supporting 5+ concurrent users per room.",
    tech: ["Next.js", "TypeScript", "Express.js", "WebSockets", "PostgreSQL", "Prisma"],
  },
];

export const achievements = [
  {
    rank: "150+",
    title: "LeetCode Problem Solving",
    desc: "Solved 150+ Data Structures and Algorithms problems, writing optimized solutions with attention to time and space complexity",
    link: null,
    linkText: null,
  },
  {
    rank: "DSA",
    title: "Java & Core DSA",
    desc: "Built strong fundamentals in Java and core DSA concepts through consistent, hands-on practice, focusing on clean, efficient, and well-structured code",
    link: null,
    linkText: null,
  },
];

export const skillCategories = [
  {
    title: "Languages",
    icon: "fas fa-code",
    skills: ["Java", "Python", "JavaScript", "TypeScript", "SQL", "HTML", "CSS"],
  },
  {
    title: "Frameworks & Libraries",
    icon: "fas fa-laptop-code",
    skills: ["React", "Next.js", "Node.js", "Express.js", "Socket.IO", "WebSockets", "REST APIs", "Spring Boot"],
  },
  {
    title: "Databases & ORM",
    icon: "fas fa-database",
    skills: ["MongoDB", "PostgreSQL", "pgvector", "Prisma"],
  },
  {
    title: "Cloud & DevOps",
    icon: "fas fa-cloud",
    skills: ["AWS", "Docker", "GKE", "CI/CD", "GitHub Actions", "Nginx"],
  },
  {
    title: "AI/ML & Generative AI",
    icon: "fas fa-brain",
    skills: ["Scikit-learn", "LangChain", "LangGraph", "RAG", "AI Agents", "Prompt Engineering", "Ollama", "n8n"],
  },
  {
    title: "Tools & Platforms",
    icon: "fas fa-tools",
    skills: ["Git", "GitHub", "Windows", "Linux"],
  },
];
