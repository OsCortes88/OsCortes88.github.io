import { projectDeepDives } from "./projectDeepDives.js";

// Page titles and descriptions. Used in the browser (PageTitle.jsx) and by
// scripts/pages.mjs, which builds one HTML file per page for GitHub Pages.
export const SITE_URL = "https://oscortes88.github.io";

export const pages = [
  {
    path: "/",
    title: "Oswaldo Cortes-Tinoco | Software Engineer in Salinas, CA",
    description:
      "Full stack software engineer building React and TypeScript web apps. See projects, experience and contact details.",
  },
  {
    path: "/projects",
    title: "Projects | Oswaldo Cortes-Tinoco",
    description:
      "Web apps and programs by Oswaldo Cortes-Tinoco, including Connect, Trackly and Mixify.",
  },
  ...projectDeepDives.map(({ slug, pageTitle, pageDescription }) => ({
    path: `/projects/${slug}`,
    title: pageTitle,
    description: pageDescription,
  })),
];

export const NOT_FOUND_TITLE = "Page not found | Oswaldo Cortes-Tinoco";
