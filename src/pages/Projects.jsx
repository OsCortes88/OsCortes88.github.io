import { useState } from "react";
import Footer from "../components/Footer";
import FunProject from "../components/FunProject";
import LetsConnect from "../components/LetsConnect";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeader";
import WorkCarousel from "../components/WorkCarousel";
import { funProjects, selectedWork } from "../data/projects";

const ALL = "All";
const allProjects = [...selectedWork, ...funProjects];
const filters = [
  ALL,
  ...new Set(allProjects.flatMap((project) => project.languages)),
];

function LanguageFilter({ language, onChange, count }) {
  return (
    <>
      <div
        role="group"
        aria-labelledby="filter-label"
        className="flex flex-col gap-3"
      >
        <span id="filter-label">Filter by language</span>
        <div className="flex flex-wrap gap-2.5 max-md:justify-center">
          {filters.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={name === language}
              onClick={() => onChange(name)}
              className="min-h-11 cursor-pointer rounded-full border-2 border-current px-4.5 transition-colors not-aria-pressed:hover:bg-ink not-aria-pressed:hover:text-page aria-pressed:bg-accent aria-pressed:text-on-accent"
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <p role="status">
        Showing {count} {language === ALL ? "selected" : language}{" "}
        {count === 1 ? "project" : "projects"}
      </p>
    </>
  );
}

export default function Projects() {
  const [language, setLanguage] = useState(ALL);

  // The filter only changes the carousel, which pulls in matching projects from
  // "Just for fun" too. The "Just for fun" list itself always shows everything.
  const work =
    language === ALL
      ? selectedWork
      : allProjects.filter((project) => project.languages.includes(language));

  return (
    <>
      <main>
        <div className="relative overflow-hidden bg-nav">
          {/* Decoration only, so the alt text is empty. On phones it sits at
              the top and fades out behind the card. */}
          <img
            src="/img/backgrounds/ribbons.webp"
            alt=""
            width={2560}
            height={1200}
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-[72%_50%] max-md:h-80 max-md:mask-b-from-60%"
          />
          <div className="shell relative py-[clamp(2.5rem,6vw,5rem)] max-md:pt-52">
            <div className="flex max-w-2xl flex-col card gap-5 bg-panel p-[clamp(1.5rem,4vw,2.75rem)] max-md:text-center">
              <h1 className="text-[clamp(2.125rem,5vw,3.75rem)]">Projects</h1>
              <p className="max-w-[60ch] text-xl/relaxed">
                From practical web apps and websites to terminal games made to
                pass the time, click around to explore my client-ready builds
                and coding experiments.
              </p>
              <LanguageFilter
                language={language}
                onChange={setLanguage}
                count={work.length}
              />
            </div>
          </div>
        </div>

        {/* The key starts the row over at the first card on every filter. Reveal
            stays outside it, so filtering doesn't replay the fade. */}
        <div className="band bg-band">
          <Reveal>
            <WorkCarousel key={language} projects={work} />
          </Reveal>
        </div>

        <section
          aria-labelledby="fun-title"
          className="shell flex flex-col gap-5 pt-10 pb-7"
        >
          <Reveal className="flex flex-col gap-2.5 max-md:text-center">
            <SectionHeading id="fun-title">Just for fun</SectionHeading>
            <p className="text-lg">
              Games and small experiments. Open one to see more.
            </p>
          </Reveal>
          <div className="border-t border-rule">
            {funProjects.map((project) => (
              <Reveal key={project.title}>
                <FunProject {...project} />
              </Reveal>
            ))}
          </div>
        </section>

        <LetsConnect />
      </main>

      <Footer />
    </>
  );
}
