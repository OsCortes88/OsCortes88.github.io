// Cards shown on Home and Projects. For a case study page, also add an entry
// to projectDeepDives.js.
// "featured: true" also shows the card on Home.
export const projects = {
  node: [
    {
      title: "Connect",
      featured: true,
      description:
        "One challenge instructors often face is capturing students' attention at the start of class. Without engagement, even the best lesson can struggle to make an impact. Yet creating meaningful icebreakers or introductory activities takes valuable planning time.\n\nConnect is an AI-powered web application that helps instructors quickly generate engaging class activities designed to build connections with students and smoothly introduce lesson content. By reducing prep time and providing relevant, tailored activities, Connect helps educators create a more engaging start to every class.",
      link: "/projects/connect",
      image: "/img/projects/Connect.png",
      date: "September 15, 2026",
    },
    {
      title: "Trackly",
      featured: true,
      description:
        "Through the Digital NEST WIT Pathway course, I had the opportunity to work on Trackly, an asset management web application that helps Digital NEST keep track of organizational assets such as computers, cameras, monitors, and more.\n\nOne challenge users faced was having to create separate entries for every asset they wanted to add to the system. This process became time-consuming, especially when managing large numbers of assets. Our goal for the summer was to develop a bulk asset import feature that would allow users to upload a CSV file containing data for multiple assets at once.",
      link: "/projects/trackly",
      image: "/img/projects/Trackly.png",
      date: "July 15, 2026",
    },
    {
      title: "LIBSC Better Maps App",
      description:
        "The Lithium-Ion Battery Supply Chain Better Maps web application was my senior capstone project at CSUMB.\n In this project, I worked closely with the National Renewable Energy Laboratory (NREL) to create a tooling application that generated graphical data on their production facilities.\nUsers could filter the data by state, products, status, and production capacity. In addition, the web application provides an export feature that allows users to download images of the map and table data.",
      link: "https://github.com/OsCortes88/LIBSC-Better-Maps",
      image: "/img/projects/LIBSC.png",
      date: "May 13, 2024",
    },
    {
      title: "Mixify App",
      featured: true,
      description:
        "This web application is for music enthusiasts, people who are eager to explore new music.\nWith Mixify, you can create an account and see the latest releases of singles, albums, and compilations on Spotify. You can also search for songs and add them to a community playlist where people can discover new music. You can visit the community playlist and preview songs if you are feeling adventurous. In addition, you can search for the top tracks of an artist.",
      link: "https://github.com/OsCortes88/Mixify",
      image: "/img/projects/mixify.png",
      date: "May 19, 2023",
    },
  ],
  cAndPython: [
    {
      title: "Panther Casino",
      description:
        "Are you looking for a way to gamble without losing any money? If so, then look no more, the Panther casino is ideal for you.\nWe have games such as roulette, blackjack, and even a number-guessing game. No real money is at stake in this casino simulator, so feel free to play as long as you wish and have fun!",
      link: "https://github.com/OsCortes88/Panther-Casino",
      image: "/img/projects/Casino.jpg",
      date: "May 14, 2022",
    },
    {
      title: "Image Filtering",
      description:
        "Have you ever wanted to apply a filter to an image? Well, now you can do it easily with a click of a button.\nThis Flask app lets users upload an image and apply filters like Grayscale, Negative, or Sepia. The edited image is saved to their computer and previewed on the webpage. It also includes a weather‑based filter that uses a weather API and a ZIP code to apply an effect that matches local conditions. Additional features include generating a collage from a single image and converting any image into ASCII art saved as a text file.",
      link: "https://github.com/OsCortes88/CST-205-Final-Project",
      image: "/img/projects/CSTProject.jpg",
      date: "May 20, 2022",
    },
  ],
  HTMLANdJS: [
    {
      title: "Google Feud Simulator",
      description:
        "Have you ever wanted to play Family Feud? Well, today is your day to play something similar with Google Feud.\nSelect one of 4 categories and attempt to get the top 10 things that Google users search for. Keep in mind that 3 strikes and you are out.",
      link: "https://github.com/OsCortes88/Google-Feud-Simulator",
      image: "/img/projects/google-project.jpg",
      date: "December 10, 2022",
    },
    {
      title: "Base Conversion",
      description:
        "Looking to learn something new? Come over and visit the Binary/Hex Website.\nThis website serves for educational purposes. Viewers can read about the different numerical systems there are, primarily the binary and hexadecimal systems. This site goes in depth as to what they are and how to make the necessary conversions.",
      link: "https://github.com/OsCortes88/Base-Converter",
      image: "/img/projects/baseconverter.png",
      date: "May 15, 2019",
    },
  ],
  java: [
    {
      title: "Battleship",
      description:
        "Want to play a game but don't have any friends? Then why not play battleship?\nThis program simulates a single-player game of Battleship in the console. Players have 20 attempts to find all of the enemy’s ships, or they will lose.",
      link: "https://github.com/OsCortes88/Battle-Ship",
      image: "/img/projects/battleship.png",
      date: "November 18, 2018",
    },
    {
      title: "Bingo",
      description:
        "Feeling bored? Come ahead and play some Bingo! This program simulates a game of bingo against the computer in a console.\nLocate the values in your ballot and clear a line before the computer does!",
      link: "https://github.com/OsCortes88/Bingo",
      image: "/img/projects/bingo.jpg",
      date: "October 10, 2018",
    },
  ],
};

export const featuredProjects = Object.values(projects)
  .flat()
  .filter((project) => project.featured);
