import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { featuredProjects } from "../data/featuredProjects";
import ButtonLink from "./ButtonLink";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeader";

const total = featuredProjects.length;

function Bars({ bars }) {
  const longest = Math.max(...bars.map((bar) => bar.minutes));

  return (
    <dl className="flex flex-col gap-4.5">
      {bars.map(({ label, value, minutes }) => (
        <div key={label} className="flex flex-wrap justify-between gap-x-3">
          <dt className="text-base text-left">{label}</dt>
          <dd className="text-base font-semibold">{value}</dd>
          <dd aria-hidden="true" className="mt-2 basis-full">
            <div
              style={{ width: `${(minutes / longest) * 100}%` }}
              className={`h-7.5 rounded-lg border-2 border-current ${
                minutes === longest ? "bg-bar-before" : "bg-bar-after"
              }`}
            />
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Slide({ project, position, isCurrent }) {
  const { name, headline, summary, bars, link, linkText, image } = project;

  return (
    <li
      aria-label={`${position} of ${total}: ${name}`}
      className={`flex shrink-0 basis-full snap-start p-4 max-md:items-start ${
        isCurrent ? "" : "max-md:h-0"
      }`}
    >
      {/* Same order everywhere: title, image, description, button. From the md
          breakpoint up, the image moves to a second column beside the rest, and
          the empty first and last rows keep the text centered next to it. */}
      <article className="grid flex-1 content-start gap-x-10 gap-y-5 card bg-page text-ink p-[clamp(1.25rem,3vw,2rem)] max-md:text-center md:grid-cols-[1fr_1.15fr] md:grid-rows-[1fr_auto_auto_auto_1fr] md:py-3">
        <div className="flex flex-col gap-3 md:row-start-2">
          <p className="inline-flex w-fit items-center rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xl font-medium max-md:self-center">
            {name}
          </p>
          <h3 className="text-[clamp(1.5rem,2.6vw,2rem)]">{headline}</h3>
        </div>
        <img
          {...image}
          loading="lazy"
          className="aspect-16/10 w-full rounded-card border border-ink/40 object-cover object-top-left md:col-start-2 md:row-span-5 md:row-start-1 md:self-center"
        />
        <div className="flex flex-col gap-4.5 md:row-start-3">
          <p className="text-left">{summary}</p>
          {bars && <Bars bars={bars} />}
        </div>
        <div className="md:row-start-4">
          <ButtonLink to={link}>{linkText}</ButtonLink>
        </div>
      </article>
    </li>
  );
}

/**
 * Featured projects, one slide at a time. The list is a normal scrolling
 * container that snaps, so swiping and tabbing through it work on their own;
 * the buttons only scroll it. On phones the hidden slides have no height, so a
 * short project does not leave a gap the size of the tallest one.
 */
export default function ProjectCarousel() {
  const [current, setCurrent] = useState(0);
  const listRef = useRef(null);
  // Where we are heading. Reading it from the scroll position instead would
  // lose clicks made while a slide is still moving.
  const target = useRef(0);
  const scrollTimer = useRef(null);

  const goTo = (index) => {
    const list = listRef.current;
    const next = (index + total) % total; // wraps around at both ends
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    target.current = next;
    setCurrent(next);
    list.scrollTo({
      left: next * list.clientWidth,
      behavior: reduceMotion ? "instant" : "smooth",
    });
  };

  // Catches swipes: once scrolling stops, see which slide we landed on
  const handleScroll = () => {
    clearTimeout(scrollTimer.current);
    scrollTimer.current = setTimeout(() => {
      const list = listRef.current;
      if (!list) return;
      target.current = Math.round(list.scrollLeft / list.clientWidth);
      setCurrent(target.current);
    }, 120);
  };

  const arrowClass =
    "inline-flex size-13 cursor-pointer items-center justify-center rounded-full border-2 border-current transition-colors hover:bg-accent-dark hover:text-on-accent";

  return (
    <section
      id="projects"
      aria-roledescription="carousel"
      aria-labelledby="projects-title"
      className="band bg-band"
    >
      <Reveal className="shell flex flex-col gap-4 pt-10 pb-8">
        <div className="flex flex-wrap items-center justify-between gap-4 max-md:flex-col">
          <SectionHeading id="projects-title">Featured projects</SectionHeading>
          <div className="flex items-center gap-3.5">
            <button
              type="button"
              aria-label="Previous project"
              aria-controls="project-slides"
              onClick={() => goTo(target.current - 1)}
              className={arrowClass}
            >
              <ChevronLeft aria-hidden="true" />
            </button>
            <span
              aria-live="polite"
              className="min-w-13 text-center font-semibold"
            >
              {current + 1} of {total}
            </span>
            <button
              type="button"
              aria-label="Next project"
              aria-controls="project-slides"
              onClick={() => goTo(target.current + 1)}
              className={arrowClass}
            >
              <ChevronRight aria-hidden="true" />
            </button>
          </div>
        </div>

        <ul
          id="project-slides"
          ref={listRef}
          onScroll={handleScroll}
          className="relative -mx-4 flex snap-x snap-mandatory overflow-x-auto overflow-y-hidden scrollbar-none"
        >
          {featuredProjects.map((project, index) => (
            <Slide
              key={project.name}
              project={project}
              position={index + 1}
              isCurrent={index === current}
            />
          ))}
        </ul>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 max-md:flex-col">
          <div aria-hidden="true" className="flex items-center gap-2.5">
            {featuredProjects.map(({ name }, index) => (
              <span
                key={name}
                className={`h-2.5 rounded-full border border-white ${
                  index === current ? "w-8 bg-white" : "w-2.5"
                }`}
              />
            ))}
          </div>
          <Link
            to="/projects"
            className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4 hover:decoration-3"
          >
            See all projects
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
