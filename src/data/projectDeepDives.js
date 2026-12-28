// One entry per case study page. The page address is /projects/<slug>.
// To add a page, copy an entry and edit it: the route, page title, sitemap
// and Previous/Next links all come from this list. Then set the project's link
// to "/projects/<slug>" in projects.js so its card points here.
//
// Optional: demoUrl (adds a "View demo" button), youtubeId, bars and steps
// ("How it works"). Leave them out and that part of the page is skipped.
// "todo" notes only show in `npm run dev`, as reminders of what to add.
//
// Keep this file plain data (no JSX or images): the build script reads it too.
export const projectDeepDives = [
  {
    slug: "connect",
    title: "Connect",
    pageTitle: "Connect: AI class warm-ups | Oswaldo Cortes-Tinoco",
    pageDescription:
      "Case study: an AI-powered web app that helps instructors plan short class warm-up activities.",
    // \u2060 keeps "warm-ups" from splitting across two lines
    headline: "Connect: class warm-\u2060ups, planned in less time",
    intro:
      "An AI tool that helps instructors plan the first 10 to 15 minutes of class.",
    // Names must match the badges in skills.js
    tech: [
      "React",
      "shadcn/ui",
      "Tailwind CSS",
      "TypeScript",
      "HTML5",
      "Vite.js",
      "Cloudflare Workers",
    ],
    youtubeId: "bFzD2TDcFJk",
    poster: "/img/projects/connect-form.webp",
    facts: [
      { label: "My role", text: "Full Stack Developer" },
      { label: "Team", text: "3 members" },
      { label: "Date", text: "September 2026" },
    ],
    problem: [
      "Classes started with low energy, and instructors spent extra time brainstorming activities that didn’t work.",
    ],
    solution: [
      "Instructors enter a topic, pick a focus and set the time. The tool generates an activity they can regenerate or mark as recommended, which helps it learn what works.",
    ],
    results: [
      "Instructors focus more on planning the class itself.",
      "Students settled in more focused and worked together more.",
    ],
    built: [
      "The prompt form that collects the topic, focus and time.",
      "Bookmarks, so instructors can reuse activities they like.",
      "Prompt and activity history, saved in the browser.",
      "Bookmark and history menus with shadcn/ui.",
    ],
    // Sections with no answers yet stay off the live site
    notes: [
      // {
      //   title: "Decisions I made",
      //   items: [
      //     {
      //       question: "Why save history in the browser?",
      //       answer: "Since instructors use activities for ",
      //     },
      //   ],
      // },
      // {
      //   title: "Working with AI",
      //   items: [
      //     {
      //       answer: "Once I had the history e",
      //       todo: "how you tested the model’s activities, and what you changed",
      //     },
      //   ],
      // },
    ],
  },
  {
    slug: "trackly",
    title: "Trackly",
    pageTitle: "Trackly: bulk asset import | Oswaldo Cortes-Tinoco",
    pageDescription:
      "Case study: a CSV import wizard that cut asset uploads from about 30 minutes to 5.",
    headline: "Trackly: bulk import that turned 30 minutes into 5",
    intro:
      "Trackly keeps track of computers, cameras and monitors across Digital NEST’s 5 California centers. I built the feature that adds many assets at once.",
    tech: ["React", "Tailwind CSS", "TypeScript", "HTML5", "Papa Parse"],
    youtubeId: "bCG3AJD3yKo",
    poster: "/img/projects/trackly-dashboard.webp",
    facts: [
      { label: "My role", text: "Full stack, CSV import" },
      { label: "Team", text: "3 members", todo: "size and roles" },
      { label: "Date", text: "Summer 2026" },
    ],
    problem: [
      "Staff had to create a separate entry for every asset. With computers, cameras and monitors to log across 5 centers, that added up fast.",
    ],
    solution: [
      "A step-by-step import wizard: upload the CSV, map columns to asset properties, validate the data, and import straight into the database.",
    ],
    bars: [
      {
        label: "Adding assets one by one:",
        value: "up to 30 min",
        minutes: 30,
      },
      { label: "Bulk CSV import:", value: "about 5 min", minutes: 5 },
    ],
    results: [],
    steps: [
      { title: "Upload", text: "Pick a CSV file listing the assets." },
      { title: "Map", text: "Match each column to an asset field." },
      { title: "Validate", text: "Catch bad data before anything is saved." },
      { title: "Import", text: "Create the assets in the database." },
    ],
    built: [
      "The logic that parses CSV data, maps and validates it, and creates the asset records.",
      "The import wizard: upload, map columns and save to Supabase.",
    ],
    notes: [],
  },
];
