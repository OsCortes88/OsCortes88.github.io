import { FolderKanban, Mail, UserRound } from "lucide-react";
import { CONTACT_URL, GITHUB_URL, LINKEDIN_URL, RESUME_URL } from "./links";
import { projectDeepDives } from "./projectDeepDives";

// Link groups in the footer, in order. "icon" sits beside the group's title.
export const footerGroups = [
  {
    title: "My work",
    icon: FolderKanban,
    links: [
      // Every project with its own page, so new ones show up here too
      ...projectDeepDives.map(({ slug, title }) => ({
        to: `/projects/${slug}`,
        label: title,
      })),
      { to: "/projects", label: "All projects" },
    ],
  },
  {
    title: "About me",
    icon: UserRound,
    links: [
      { to: "/#experience", label: "Experience" },
      { to: "/#skills", label: "Skills" },
      { to: RESUME_URL, label: "Resume" },
    ],
  },
  {
    title: "Get in touch",
    icon: Mail,
    links: [
      { to: CONTACT_URL, label: "Email me" },
      { to: LINKEDIN_URL, label: "LinkedIn" },
      { to: GITHUB_URL, label: "GitHub" },
    ],
  },
];
