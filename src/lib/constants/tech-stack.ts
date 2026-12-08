import {
  BunJs,
  Docker,
  Figma,
  Framer,
  Git,
  MongoDB,
  NextJs,
  NodeJs,
  Python,
  React,
  ReactQuery,
  Redis,
  Redux,
  ShadcnUI,
  TailwindCSS,
  TypeScript,
  Appwrite,
  Astro
} from "developer-icons";

import HonoIcon from '@/components/ui/icons/hono.astro'
import FastapiIcon from '@/components/ui/icons/fastapi.astro'


export const TECH_STACK_CATEGORIES = [
  "Languages",
  "Frontend",
  "Backend",
  "Data",
  "Tools",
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
    title: "Astro.js",
    category: "Frontend",
    href: "https://astro.build/",
    icon: Astro,
  },
  {
    title: "Tailwind CSS",
    category: "Frontend",
    href: "https://tailwindcss.com/",
    icon: TailwindCSS,
  },
  {
    title: "Redux",
    category: "Frontend",
    href: "https://redux.js.org/",
    icon: Redux,
  },
  {
    title: "Zustand",
    category: "Frontend",
    href: "https://zustand-demo.pmnd.rs/",
  },
  {
    title: "React Query",
    category: "Frontend",
    href: "https://tanstack.com/query/latest",
    icon: ReactQuery,
  },
  {
    title: "shadcn/ui",
    category: "Frontend",
    href: "https://ui.shadcn.com/",
    icon: ShadcnUI,
  },
  {
    title: "Motion",
    category: "Frontend",
    href: "https://motion.dev/",
    icon: Framer,
  },


  {
    title: "Node.js",
    category: "Backend",
    href: "https://nodejs.org/",
    icon: NodeJs,
  },
  {
    title: "Bun",
    category: "Backend",
    href: "https://bun.sh/",
    icon: BunJs,
  },
  {
    title: "FastAPI",
    category: "Backend",
    href: "https://fastapi.tiangolo.com/",
    icon: FastapiIcon
  },
  {
    title: "Honojs",
    category: "Backend",
    href: "https://hono.dev/",
    icon: HonoIcon
  },
  {
    title: "Appwrite",
    category: "Backend",
    href: "https://appwrite.io",
    icon: Appwrite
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
    category: "Tools",
    href: "https://www.docker.com/",
    icon: Docker,
  },
  {
    title: "Git",
    category: "Tools",
    href: "https://git-scm.com/",
    icon: Git,
  },



  {
    title: "Figma",
    category: "Tools",
    href: "https://www.figma.com/",
    icon: Figma,
  },
];

