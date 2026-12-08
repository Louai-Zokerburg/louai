import LinkedinIcon from "@/components/ui/icons/linkedin.astro";
import XIcon from "@/components/ui/icons/x.astro";
import GithubIcon from "@/components/ui/icons/github.astro";

export const NAV_LINKS = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "Articles",
    href: "/articles",
  },
  {
    label: "Projects",
    href: "/projects",
  },
] as const;

export const SOCIAL_LINKS = [
  {
    name: "GitHub",
    icon: GithubIcon,
    url: "https://github.com/Louai-Zokerburg",
  },
  {
    name: "LinkedIn",
    icon: LinkedinIcon,
    url: "https://www.linkedin.com/in/louai-boumediene-018919262/",
  },
  {
    name: "X (Twitter)",
    icon: XIcon,
    url: "https://x.com/Louai_Dourov",
  },
];
export const HOME_SECTIONS = [
  { id: "about", label: "about", title: "About", keywords: "bio who" },
  { id: "now", label: "now", title: "Now", keywords: "currently doing" },
  {
    id: "experience",
    label: "experience",
    title: "Experience",
    keywords: "work jobs career cv",
  },
  {
    id: "featured-projects",
    label: "projects",
    title: "Featured projects",
    keywords: "",
  },
  {
    id: "latest-articles",
    label: "articles",
    title: "Latest articles",
    keywords: "blog",
  },
  {
    id: "tech-stack",
    label: "stack",
    title: "Tech stack",
    keywords: "skills tools languages",
  },
] as const;
