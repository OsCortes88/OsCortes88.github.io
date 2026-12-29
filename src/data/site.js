import { projectDeepDives } from "./projectDeepDives.js";

// Page titles and descriptions. Used in the browser (PageTitle.jsx) and by
// scripts/pages.mjs, which builds one HTML file per page for GitHub Pages.
export const SITE_URL = "https://oscortes88.github.io";

export const pages = [
  {
    path: "/",
    title: "Oswaldo Cortes-Tinoco | Software Engineer",
    description:
      "Full stack software engineer building React and TypeScript web apps. See projects, experience and contact details.",
  },
  {
    path: "/projects",
    title: "Projects | Oswaldo Cortes-Tinoco",
    description:
      "Web apps and programs by Oswaldo Cortes-Tinoco, including Connect, Trackly and Mixify.",
  },
  {
    path: "/resume",
    title: "Resume | Oswaldo Cortes-Tinoco",
    description:
      "Resume of Oswaldo Cortes-Tinoco, a software engineer who works in React and TypeScript.",
  },
  {
    path: "/contact",
    title: "Contact | Oswaldo Cortes-Tinoco",
    description:
      "Contact Oswaldo Cortes-Tinoco about software engineering roles or a website for your business.",
  },
  ...projectDeepDives.map(({ slug, pageTitle, pageDescription }) => ({
    path: `/projects/${slug}`,
    title: pageTitle,
    description: pageDescription,
  })),
];

export const NOT_FOUND_TITLE = "Page not found | Oswaldo Cortes-Tinoco";
