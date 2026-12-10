import type { Experience } from "../types";

export const EXPERIENCES: Experience[] = [
  {
    company: "Activepieces",
    positions: [
      {
        title: "Senior Software Engineer",
        year: "12.2026 - present",
        description: `
- Building **AI features end to end** for Activepieces, an AI-first workflow automation platform, from the database and API to the UI.
            `,
        skills: [
          "TypeScript",
          "Node.js",
          "Fastify",
          "PostgreSQL",
          "Redis",
          "BullMQ",
          "React",
          "LLM APIs",
        ],
      },
      {
        title: "Software Engineer",
        year: "05.2025 - 12.2026",
        description: `
- In 2025, led the **self-serve billing system** for Activepieces: plans, checkout and AI credits, so customers can sign up, pay and upgrade on their own.
- In 2026, led the **AI Center** project: one place where admins connect AI providers and keys, choose the models used across the platform and see AI usage.
- Also built features that **embed customers** asked for, like formula functions in the flow builder, owned the **agent step** for a period, and took part in **support rotations**.
            `,
        skills: [
          "TypeScript",
          "Node.js",
          "Fastify",
          "PostgreSQL",
          "Redis",
          "BullMQ",
          "React",
          "Stripe",
          "LLM APIs",
        ],
      },
    ],
  },
  {
    company: "BIGmama Technology",
    positions: [
      {
        title: "Full-stack Engineer",
        year: "04.2024 - 04.2025",
        description: `
- Worked on **Hyko.ai**, an AI automation platform: front end in Next.js and React, backend in FastAPI and MongoDB.
- Helped the AI team add **OpenAI models** and build a **RAG system** on Elasticsearch.
- Did **code reviews** and helped junior developers.
            `,
        skills: [
          "Next.js",
          "React",
          "Python",
          "FastAPI",
          "MongoDB",
          "Redis",
          "Elasticsearch",
          "Docker",
          "Kubernetes",
        ],
      },
      {
        title: "Backend Engineer",
        year: "01.2024 - 04.2024",
        description: `
- Built and maintained a **background job system** with ARQ and Redis.
- Deployed services with **Docker**, added linting with Ruff and improved CI with **GitHub Actions**.
            `,
        skills: [
          "Python",
          "FastAPI",
          "MongoDB",
          "Redis",
          "ARQ",
          "Docker",
          "GitHub Actions",
        ],
      },
    ],
  },
  {
    company: "Freelance",
    positions: [
      {
        title: "Web Developer",
        year: "2023",
        description: `
- Built websites for small businesses and **MERN apps** for students.
            `,
        skills: ["React", "Node.js", "Express.js", "MongoDB"],
      },
    ],
  },
  {
    company: "Digital Fennec",
    positions: [
      {
        title: "Frontend Developer Intern",
        year: "01.2023 - 03.2023",
        description: `
- Redesigned and built a landing page for the company with Next.js and React.
            `,
        skills: ["Next.js", "React"],
      },
    ],
  },
  {
    company: "Education",
    positions: [
      {
        title: "Web Development & Infographics | University M'hamed Bougara",
        year: "09.2022 - 07.2025",
        description: `
- Studied software engineering and web development, with C/C++, Linux, networking and relational databases.
            `,
        skills: [
          "C/C++",
          "Linux",
          "Algorithms",
          "Networking",
          "Relational Databases",
        ],
      },
    ],
  },
];
