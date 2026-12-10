import type { Experience } from "../types";

export const EXPERIENCES: Experience[] = [
  {
    company: "Activepieces",
    about: "AI-first workflow automation, open source (26k stars on GitHub)",
    positions: [
      { title: "Senior Software Engineer", year: "12.2026 - present" },
      { title: "Software Engineer", year: "05.2025 - 12.2026" },
    ],
    points: [
      "In 2025, led the **self-serve billing system** for Activepieces: plans, checkout and AI credits, so customers can sign up, pay and upgrade on their own.",
      "In 2026, led the **AI Center** project: one place where admins connect AI providers and keys, choose the models used across the platform and see AI usage.",
      "Also built features that **embed customers** asked for, like formula functions in the flow builder, owned the **agent step** for a period, and took part in **support rotations**.",
    ],
  },
  {
    company: "BIGmama Technology",
    about: "Hyko.ai, an AI automation platform",
    positions: [
      { title: "Full-stack Engineer", year: "04.2024 - 04.2025" },
      { title: "Backend Engineer", year: "01.2024 - 04.2024" },
    ],
    points: [
      "Worked on **Hyko.ai**: front end in Next.js and React, backend in FastAPI and MongoDB.",
      "Built and maintained a **background job system** with ARQ and Redis, and deployed services with Docker and GitHub Actions.",
      "Helped the AI team add **OpenAI models** and build a **RAG system** on Elasticsearch, and did code reviews for junior developers.",
    ],
  },
  {
    company: "Earlier",
    positions: [
      { title: "Freelance web developer", year: "2023" },
      {
        title: "Front-end intern, Digital Fennec",
        year: "01.2023 - 03.2023",
      },
    ],
  },
  {
    company: "Education",
    positions: [
      {
        title: "Web Development & Infographics, University M'hamed Bougara",
        year: "09.2022 - 07.2025",
      },
    ],
  },
];
