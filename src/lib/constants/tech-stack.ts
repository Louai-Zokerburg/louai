import type { LucideIcon } from "lucide-react";
import {
  Binary,
  Bot,
  Cable,
  Database,
  FlaskConical,
  Inbox,
  Network,
  Plug,
  Radio,
  Share2,
  ShieldCheck,
} from "lucide-react";

export const TECH_STACK_CATEGORIES = [
  "Languages",
  "Frontend",
  "Backend",
  "Data & Messaging",
  "Cloud & DevOps",
  "Testing & Observability",
  "AI",
  "Fundamentals",
] as const;

type TechStackItem = {
  title: string;
  category: (typeof TECH_STACK_CATEGORIES)[number];
  href: string;
  logo?: string;
  logoDark?: string;
  icon?: LucideIcon;
};

export const TECH_STACK: TechStackItem[] = [
  {
    title: "TypeScript",
    category: "Languages",
    href: "https://www.typescriptlang.org/",
    logo: "/icons/tech/typescript.svg",
  },
  {
    title: "JavaScript",
    category: "Languages",
    href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
    logo: "/icons/tech/javascript.svg",
  },
  {
    title: "Python",
    category: "Languages",
    href: "https://www.python.org/",
    logo: "/icons/tech/python.svg",
  },
  {
    title: "Go",
    category: "Languages",
    href: "https://go.dev/",
    logo: "/icons/tech/go.svg",
  },
  {
    title: "SQL",
    category: "Languages",
    href: "https://en.wikipedia.org/wiki/SQL",
    icon: Database,
  },
  {
    title: "React",
    category: "Frontend",
    href: "https://react.dev/",
    logo: "/icons/tech/react.svg",
  },
  {
    title: "Next.js",
    category: "Frontend",
    href: "https://nextjs.org/",
    logo: "/icons/tech/nextjs.svg",
  },
  {
    title: "Node.js",
    category: "Backend",
    href: "https://nodejs.org/",
    logo: "/icons/tech/nodejs.svg",
  },
  {
    title: "Fastify",
    category: "Backend",
    href: "https://fastify.dev/",
    logo: "/icons/tech/fastify.svg",
    logoDark: "/icons/tech/fastify-dark.svg",
  },
  {
    title: "FastAPI",
    category: "Backend",
    href: "https://fastapi.tiangolo.com/",
    logo: "/icons/tech/fastapi.svg",
  },
  {
    title: "GraphQL",
    category: "Backend",
    href: "https://graphql.org/",
    logo: "/icons/tech/graphql.svg",
  },
  {
    title: "gRPC",
    category: "Backend",
    href: "https://grpc.io/",
    logo: "/icons/tech/grpc.svg",
    logoDark: "/icons/tech/grpc-dark.svg",
  },
  {
    title: "WebSockets",
    category: "Backend",
    href: "https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API",
    icon: Cable,
  },
  {
    title: "PostgreSQL",
    category: "Data & Messaging",
    href: "https://www.postgresql.org/",
    logo: "/icons/tech/postgresql.svg",
  },
  {
    title: "MongoDB",
    category: "Data & Messaging",
    href: "https://www.mongodb.com/",
    logo: "/icons/tech/mongodb.svg",
  },
  {
    title: "Redis",
    category: "Data & Messaging",
    href: "https://redis.io/",
    logo: "/icons/tech/redis.svg",
  },
  {
    title: "Message Queues",
    category: "Data & Messaging",
    href: "https://en.wikipedia.org/wiki/Message_queue",
    icon: Inbox,
  },
  {
    title: "Pub/Sub",
    category: "Data & Messaging",
    href: "https://en.wikipedia.org/wiki/Publish%E2%80%93subscribe_pattern",
    icon: Radio,
  },
  {
    title: "Linux",
    category: "Cloud & DevOps",
    href: "https://www.kernel.org/",
    logo: "/icons/tech/linux.png",
  },
  {
    title: "Docker",
    category: "Cloud & DevOps",
    href: "https://www.docker.com/",
    logo: "/icons/tech/docker.svg",
  },
  {
    title: "Kubernetes",
    category: "Cloud & DevOps",
    href: "https://kubernetes.io/",
    logo: "/icons/tech/kubernetes.svg",
  },
  {
    title: "Helm",
    category: "Cloud & DevOps",
    href: "https://helm.sh/",
    logo: "/icons/tech/helm.svg",
    logoDark: "/icons/tech/helm-dark.svg",
  },
  {
    title: "Terraform",
    category: "Cloud & DevOps",
    href: "https://www.terraform.io/",
    logo: "/icons/tech/terraform.svg",
  },
  {
    title: "AWS",
    category: "Cloud & DevOps",
    href: "https://aws.amazon.com/",
    logo: "/icons/tech/amazonwebservices.svg",
    logoDark: "/icons/tech/amazonwebservices-dark.svg",
  },
  {
    title: "GitHub Actions",
    category: "Cloud & DevOps",
    href: "https://github.com/features/actions",
    logo: "/icons/tech/githubactions.svg",
  },
  {
    title: "Vitest",
    category: "Testing & Observability",
    href: "https://vitest.dev/",
    logo: "/icons/tech/vitest.svg",
  },
  {
    title: "Playwright",
    category: "Testing & Observability",
    href: "https://playwright.dev/",
    logo: "/icons/tech/playwright.svg",
  },
  {
    title: "OpenTelemetry",
    category: "Testing & Observability",
    href: "https://opentelemetry.io/",
    logo: "/icons/tech/opentelemetry.svg",
  },
  {
    title: "Grafana",
    category: "Testing & Observability",
    href: "https://grafana.com/",
    logo: "/icons/tech/grafana.svg",
  },
  {
    title: "AI Agents",
    category: "AI",
    href: "https://www.anthropic.com/engineering/building-effective-agents",
    icon: Bot,
  },
  {
    title: "LLM Evals",
    category: "AI",
    href: "https://en.wikipedia.org/wiki/Large_language_model",
    icon: FlaskConical,
  },
  {
    title: "MCP",
    category: "AI",
    href: "https://modelcontextprotocol.io/",
    icon: Plug,
  },
  {
    title: "Data Structures & Algorithms",
    category: "Fundamentals",
    href: "https://en.wikipedia.org/wiki/Data_structure",
    icon: Binary,
  },
  {
    title: "System Design",
    category: "Fundamentals",
    href: "https://github.com/donnemartin/system-design-primer",
    icon: Network,
  },
  {
    title: "Distributed Systems",
    category: "Fundamentals",
    href: "https://en.wikipedia.org/wiki/Distributed_computing",
    icon: Share2,
  },
  {
    title: "Web Security",
    category: "Fundamentals",
    href: "https://owasp.org/www-project-top-ten/",
    icon: ShieldCheck,
  },
];
