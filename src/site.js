// Page titles and descriptions. Used in the browser (PageTitle.jsx) and by
// scripts/pages.mjs, which builds one HTML file per page for GitHub Pages.
export const SITE_URL = "https://oscortes88.github.io";

// Add a project here when you add a page for it.
// Its address becomes /projects/<slug>.
export const projectPages = [
  {
    slug: "connect",
    title: "Connect: AI class warm-ups | Oswaldo Cortes-Tinoco",
    description:
      "Case study: an AI-powered web app that helps instructors plan short class warm-up activities.",
  },
  {
    slug: "trackly",
    title: "Trackly: bulk asset import | Oswaldo Cortes-Tinoco",
    description:
      "Case study: a CSV import wizard that cut asset uploads from about 30 minutes to 5.",
  },
];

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
  ...projectPages.map(({ slug, ...page }) => ({
    path: `/projects/${slug}`,
    ...page,
  })),
];

export const NOT_FOUND_TITLE = "Page not found | Oswaldo Cortes-Tinoco";
