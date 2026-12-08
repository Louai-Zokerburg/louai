import {
  AWS,
  Docker,
  GraphQL,
  Kubernetes,
  MongoDB,
  NextJs,
  NodeJs,
  Playwright,
  PostgreSQL,
  Python,
  React,
  Redis,
  TypeScript,
  Vitest,
} from "developer-icons";
import { Cable, Workflow } from "lucide-react";

import FastapiIcon from "@/components/ui/icons/fastapi.astro";

export const TECH_STACK_CATEGORIES = [
  "Languages",
  "Frontend",
  "Backend",
  "Data",
  "Cloud & DevOps",
  "Testing",
] as const;

export const TECH_STACK = [
  {
    title: "TypeScript",
    category: "Languages",
    href: "https://www.typescriptlang.org/",
    icon: TypeScript,
  },
  {
    title: "Python",
    category: "Languages",
    href: "https://www.python.org/",
    icon: Python,
  },
  {
    title: "React",
    category: "Frontend",
    href: "https://react.dev/",
    icon: React,
  },
  {
    title: "Next.js",
    category: "Frontend",
    href: "https://nextjs.org/",
    icon: NextJs,
  },
  {
    title: "Node.js",
    category: "Backend",
    href: "https://nodejs.org/",
    icon: NodeJs,
  },
  {
    title: "FastAPI",
    category: "Backend",
    href: "https://fastapi.tiangolo.com/",
    icon: FastapiIcon,
  },
  {
    title: "GraphQL",
    category: "Backend",
    href: "https://graphql.org/",
    icon: GraphQL,
  },
  {
    title: "WebSockets",
    category: "Backend",
    href: "https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API",
    icon: Cable,
  },
  {
    title: "PostgreSQL",
    category: "Data",
    href: "https://www.postgresql.org/",
    icon: PostgreSQL,
  },
  {
    title: "MongoDB",
    category: "Data",
    href: "https://www.mongodb.com/",
    icon: MongoDB,
  },
  {
    title: "Redis",
    category: "Data",
    href: "https://redis.io/",
    icon: Redis,
  },
  {
    title: "Docker",
    category: "Cloud & DevOps",
    href: "https://www.docker.com/",
    icon: Docker,
  },
  {
    title: "Kubernetes",
    category: "Cloud & DevOps",
    href: "https://kubernetes.io/",
    icon: Kubernetes,
  },
  {
    title: "AWS",
    category: "Cloud & DevOps",
    href: "https://aws.amazon.com/",
    icon: AWS,
  },
  {
    title: "GitHub Actions",
    category: "Cloud & DevOps",
    href: "https://github.com/features/actions",
    icon: Workflow,
  },
  {
    title: "Vitest",
    category: "Testing",
    href: "https://vitest.dev/",
    icon: Vitest,
  },
  {
    title: "Playwright",
    category: "Testing",
    href: "https://playwright.dev/",
    icon: Playwright,
  },
];
