import { AppWindow, CodeXml, Database, Server, Wrench } from "lucide-react";

// Skill badges shown on Home, grouped by section. Project pages reuse them by
// name through <TechBadges />. "icon" sits beside the group's title.
export const groups = [
  {
    title: "Languages",
    icon: CodeXml,
    badges: [
      {
        name: "JavaScript",
        logo: "javascript",
        logoColor: "black",
        labelColor: "F7DF1E",
      },
      {
        name: "TypeScript",
        logo: "typescript",
        logoColor: "white",
        labelColor: "3178C6",
      },
      {
        name: "Java",
        logo: "coffeescript",
        logoColor: "white",
        labelColor: "ED8B00",
      },
      { name: "Go", logo: "go", logoColor: "white", labelColor: "00ADD8" },
    ],
  },
  {
    title: "Frontend",
    icon: AppWindow,
    badges: [
      {
        name: "React",
        logo: "react",
        logoColor: "61DAFB",
        labelColor: "20232a",
      },
      {
        name: "shadcn/ui",
        logo: "shadcnui",
        logoColor: "white",
        labelColor: "000000",
      },
      {
        name: "Tailwind CSS",
        logo: "tailwind-css",
        logoColor: "white",
        labelColor: "38B2AC",
      },

      {
        name: "HTML5",
        logo: "html5",
        logoColor: "white",
        labelColor: "E34F26",
      },
      {
        name: "Next.js",
        logo: "next.js",
        logoColor: "white",
        labelColor: "000000",
      },
      {
        name: "Vite.js",
        logo: "vite",
        logoColor: "white",
        labelColor: "BD34FE",
      },
      {
        name: "Papa Parse",
        logo: encodeURIComponent(
          `data:image/svg+xml;base64,${btoa(`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><path d="M2.208 10.624l4.544 39.392L32 64l25.248-13.984 4.544-39.392L32 0z" fill="#dc1431"/><path d="M32 7.104v-.032V64l25.248-13.984 4.544-39.392L32 0z" fill="#c30e2f"/><path d="M32 7.072l-18.624 41.76h6.944l3.744-9.344h15.808l3.744 9.344h6.944zm5.44 26.656H26.56L32 20.64z" fill="#fff"/><script xmlns=""/></svg>`)}`,
        ),
        logoColor: "white",
        labelColor: "20232a",
      },
    ],
  },
  {
    title: "Backend",
    icon: Server,
    badges: [
      {
        name: "Node.js",
        logo: "node.js",
        logoColor: "white",
        labelColor: "339933",
      },
      {
        name: "Express",
        logo: "express",
        logoColor: "white",
        labelColor: "000000",
      },
      {
        name: "Spring Boot",
        logo: "spring-boot",
        logoColor: "white",
        labelColor: "6DB33F",
      },
    ],
  },
  {
    title: "Databases",
    icon: Database,
    badges: [
      {
        name: "MySQL",
        logo: "mysql",
        logoColor: "white",
        labelColor: "4479A1",
      },
      {
        name: "MongoDB",
        logo: "mongodb",
        logoColor: "white",
        labelColor: "47A248",
      },
    ],
  },
  {
    title: "Tools",
    icon: Wrench,
    badges: [
      { name: "Git", logo: "git", logoColor: "white", labelColor: "F05033" },
      {
        name: "GitHub",
        logo: "github",
        logoColor: "white",
        labelColor: "181717",
      },
      { name: "Jest", logo: "jest", logoColor: "white", labelColor: "C21325" },
      {
        name: "Cloudflare Workers",
        logo: "cloudflare",
        logoColor: "white",
        labelColor: "F38020",
      },
    ],
  },
];

// Badges for project tech that isn't in the Skills section on Home
export const projectOnlyBadges = [
  {
    name: "Python",
    logo: "python",
    logoColor: "white",
    labelColor: "3776AB",
  },
  { name: "Flask", logo: "flask", logoColor: "white", labelColor: "000000" },
  {
    name: "C++",
    logo: "cplusplus",
    logoColor: "white",
    labelColor: "00599C",
  },
];
