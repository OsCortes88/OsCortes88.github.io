// Projects page content. "languages" drives the filter at the top of the page,
// so a new language shows up there on its own.

// Cards in the "Selected work" carousel, in order. For a case study page, also
// add an entry to projectDeepDives.js and link to "/projects/<slug>".
export const selectedWork = [
  {
    title: "Trackly",
    headline: "Cut multi-asset uploads from up to 30 minutes to about 5",
    summary:
      "The fix: A CSV import for the app Digital NEST uses to track equipment across 5 centers.",
    languages: ["TypeScript"],
    tech: ["TypeScript", "React", "Tailwind CSS"],
    link: "/projects/trackly",
    image: "/img/projects/trackly-dashboard.webp",
    alt: "Trackly dashboard with asset counts and charts",
  },
  {
    title: "Connect",
    // \u2060 keeps "warm-up" from splitting across two lines
    headline:
      "An AI tool that suggests activities to fit the topic, the focus and the time.",
    summary:
      "Gives instructors a class warm-\u2060up, requiring less planning time.",
    languages: ["TypeScript"],
    tech: ["TypeScript", "React", "Cloudflare Workers"],
    link: "/projects/connect",
    image: "/img/projects/connect-form.webp",
    alt: "Connect form for generating a class warm-up",
  },
  {
    title: "LIBSC Better Maps",
    headline:
      "Senior capstone at CSUMB with the National Renewable Energy Laboratory (NREL).",
    summary:
      "Mapped Lithium-ion battery supply chain facilities. Filter by state, product, status and capacity.",
    languages: ["JavaScript"],
    tech: ["JavaScript", "Node.js"],
    link: "https://github.com/OsCortes88/LIBSC-Better-Maps",
    image: "/img/projects/libsc-map.webp",
    alt: "Map of battery supply chain facilities in North America",
  },
  {
    title: "Mixify",
    headline: "Ever wanted a simple and seamless music brwosing experience?",
    summary:
      "Search songs, preview them and add finds to a community playlist.",
    languages: ["JavaScript"],
    tech: ["JavaScript", "Node.js"],
    link: "https://github.com/OsCortes88/Mixify",
    image: "/img/projects/mixify-home.webp",
    alt: "Mixify home page showing new singles",
  },
];

// Rows in the "Just for fun" list, newest first
export const funProjects = [
  {
    title: "Google Feud Simulator",
    headline: "Guess the top 10 Google searches",
    summary:
      "Pick one of 4 categories and guess what people search for. Three strikes and you are out.",
    year: 2022,
    languages: ["JavaScript"],
    tech: ["JavaScript", "HTML5"],
    link: "https://github.com/OsCortes88/Google-Feud-Simulator",
    image: "/img/projects/google-project.jpg",
    alt: "Google Feud board with ten hidden answers",
  },
  {
    title: "Image Filtering",
    headline: "Photo filters that match your local weather",
    summary:
      "Upload an image and apply grayscale, negative or sepia. It can also match the weather at your ZIP code, build a collage or turn a photo into ASCII art.",
    year: 2022,
    languages: ["Python"],
    tech: ["Python", "Flask"],
    link: "https://github.com/OsCortes88/CST-205-Final-Project",
    image: "/img/projects/CSTProject.jpg",
    alt: "Coastline photo with a weather filter applied",
  },
  {
    title: "Panther Casino",
    headline: "Roulette, blackjack and number guessing",
    summary: "A casino simulator where no real money is at stake.",
    year: 2022,
    languages: ["C++"],
    tech: ["C++"],
    link: "https://github.com/OsCortes88/Panther-Casino",
    image: "/img/projects/Casino.jpg",
    alt: "Roulette wheel and table",
  },
  {
    title: "Base Conversion",
    headline: "Learn binary and hexadecimal",
    summary: "Explains number systems and walks through the conversions.",
    year: 2019,
    languages: ["JavaScript"],
    tech: ["JavaScript", "HTML5"],
    link: "https://github.com/OsCortes88/Base-Converter",
    image: "/img/projects/baseconverter.png",
    alt: "Binary and hex learning site",
  },
  {
    title: "Battleship",
    headline: "Find every ship in 20 tries",
    summary: "A single-player game of Battleship that runs in the console.",
    year: 2018,
    languages: ["Java"],
    tech: ["Java"],
    link: "https://github.com/OsCortes88/Battle-Ship",
    image: "/img/projects/battleship.webp",
    alt: "Battleship cover art",
  },
  {
    title: "Bingo",
    headline: "Clear a line before the computer does",
    summary: "A console game of bingo against the computer.",
    year: 2018,
    languages: ["Java"],
    tech: ["Java"],
    link: "https://github.com/OsCortes88/Bingo",
    image: "/img/projects/bingo.jpg",
    alt: "Bingo balls",
  },
];
