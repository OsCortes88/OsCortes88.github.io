// One entry per case study page. The page address is /projects/<slug>.
// To add a page, copy an entry and edit it: the route, page title, sitemap
// and Back/Next links all come from this list. Then set the project's link to
// "/projects/<slug>" in projects.js so its card points here.
//
// Keep this file plain data (no JSX or images): the build script reads it too.
export const projectDeepDives = [
  {
    slug: "connect",
    title: "Connect",
    pageTitle: "Connect: AI class warm-ups | Oswaldo Cortes-Tinoco",
    pageDescription:
      "Case study: an AI-powered web app that helps instructors plan short class warm-up activities.",
    intro:
      "Digital NEST runs multiple programs that help members explore tech and build themselves professionally. One thing nearly every instructor has in common is their 10-to-15-minute connection activities. Sometimes these tie to the day’s subject, and sometimes they’re just a way to get to know members better.",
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
    problem: [
      "Across different courses, student engagement at the beginning of class is low, which makes sessions feel low-energy and boring.",
      "In addition, instructors noted that it was frustrating to spend extra time brainstorming activities that didn’t work.",
    ],
    goal: [
      "Ship a working tool that improves student engagement in the first 10 to 15 minutes of class, grounded in how instructors actually run their rooms. The tool must also help instructors brainstorm activities.",
    ],
    solution: [
      "An AI tool where an instructor enters today’s topic, chooses whether the warm-up should tie into that topic or build community in the room, and sets how much time they have. The tool generates an activity, and the instructor can regenerate it or mark it as recommended, which helps the model learn what does and doesn’t work.",
    ],
    results: [
      "Instructors spend less time planning activities and can focus more on class planning.",
      "Students transitioned into class more focused, and collaboration among them increased.",
    ],
    // Shown beside the results. Use highlights, or a single metric (see Trackly)
    highlights: [
      {
        icon: "clock",
        label: "Instructor",
        text: "More time for class planning",
      },
      {
        icon: "users",
        label: "Student",
        text: "Focused starts, more collaboration",
      },
    ],
    contributions: [
      {
        area: "Backend",
        items: [
          "Engineered client-side storage logic that saves each instructor’s prompt and activity history in the browser’s localStorage.",
          "Implemented a bookmarking feature so instructors can save and reuse prompts and activities they plan to use again.",
        ],
      },
      {
        area: "Frontend",
        items: [
          "Built the prompt form components to take in user input and send it to the backend.",
          "Incorporated Shadcn components to create mini bookmark and history menus.",
        ],
      },
    ],
  },
  {
    slug: "trackly",
    title: "Trackly",
    pageTitle: "Trackly: bulk asset import | Oswaldo Cortes-Tinoco",
    pageDescription:
      "Case study: a CSV import wizard that cut asset uploads from about 30 minutes to 5.",
    intro:
      "An asset management web app that helps Digital NEST keep track of computers, cameras, monitors, and more throughout their 5 centers in California.",
    tech: ["React", "Tailwind CSS", "TypeScript", "HTML5", "Papa Parse"],
    youtubeId: "bCG3AJD3yKo",
    problem: [
      "Uploading multiple assets one at a time was slow and time-consuming.",
    ],
    goal: [
      "Build a semi-automated bulk import feature so users can upload a CSV file containing a list of assets and store them in the application.",
    ],
    solution: [
      "A step-by-step import wizard: upload the CSV, map columns to asset properties, validate the data, and import straight into the database.",
    ],
    results: [
      "Uploading assets that used to take up to 30 minutes now takes about 5 minutes, making asset management far more efficient for staff.",
    ],
    metric: "30 min → 5 min",
    contributions: [
      {
        area: "Backend",
        items: [
          "Wrote the logic that parses CSV data, maps and validates it, and creates asset entities for database storage.",
        ],
      },
      {
        area: "Frontend",
        items: [
          "Built the bulk import wizard UI: upload a CSV, map columns to asset fields, and save assets to Supabase.",
        ],
      },
    ],
  },
];
