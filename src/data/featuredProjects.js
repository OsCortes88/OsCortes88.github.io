// Slides in the Home carousel, in order. "bars" is optional: each bar's width
// is its minutes compared with the longest one.
export const featuredProjects = [
  {
    name: "Trackly",
    headline: "30 minutes of data entry, down to 5",
    summary:
      "I built the CSV import that lets Digital NEST staff add laptops, cameras and monitors in one go.",
    bars: [
      {
        label: "Adding assets one by one:",
        value: "up to 30 min",
        minutes: 30,
      },
      { label: "Bulk CSV import:", value: "about 5 min", minutes: 5 },
    ],
    link: "/projects/trackly",
    linkText: "View Trackly",
    image: {
      src: "/img/projects/trackly-dashboard.webp",
      alt: "Trackly dashboard showing asset counts and charts",
      width: 1200,
      height: 598,
    },
  },
  {
    name: "Connect",
    headline: "Class warm-ups, planned in less time",
    summary:
      "An AI tool that gives instructors an activity that fits the topic and the time they have.",
    link: "/projects/connect",
    linkText: "View Connect",
    image: {
      src: "/img/projects/connect-form.webp",
      alt: "Connect form for generating a class warm-up",
      width: 672,
      height: 381,
    },
  },
  {
    name: "Mixify",
    headline: "Find new music and share it",
    summary:
      "Browse new Spotify releases, preview songs and add finds to a community playlist.",
    link: "https://github.com/OsCortes88/Mixify",
    linkText: "View Mixify on GitHub",
    image: {
      src: "/img/projects/mixify-home.webp",
      alt: "Mixify home page showing new singles",
      width: 1200,
      height: 637,
    },
  },
];
