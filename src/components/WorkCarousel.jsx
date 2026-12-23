import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import ProjectCard from "./ProjectCard";
import SectionHeading from "./SectionHeader";

/**
 * Row of project cards that scrolls sideways. The arrows show only when there
 * is something to scroll to, and dim at each end.
 */
export default function WorkCarousel({ projects }) {
  const listRef = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: true });
  const canScroll = !(edges.start && edges.end);

  const measure = () => {
    // Can still fire once while the page is changing, after the list is gone
    if (!listRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = listRef.current;
    const start = scrollLeft < 8;
    const end = scrollLeft > scrollWidth - clientWidth - 8;
    // Keeping the same object when nothing changed skips a render per scroll
    setEdges((old) =>
      old.start === start && old.end === end ? old : { start, end },
    );
  };

  useEffect(() => {
    const observer = new ResizeObserver(measure);
    observer.observe(listRef.current);
    return () => observer.disconnect();
  }, []);

  const move = (direction) => {
    const list = listRef.current;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    list.scrollBy({
      left: direction * (list.firstElementChild.offsetWidth + 24),
      behavior: reduceMotion ? "instant" : "smooth",
    });
  };

  // aria-disabled rather than disabled, so the button keeps keyboard focus
  // when you reach the last card
  const arrowClass =
    "inline-flex size-13 cursor-pointer items-center justify-center rounded-full bg-accent text-on-accent transition-colors hover:bg-accent-dark aria-disabled:pointer-events-none aria-disabled:opacity-40";

  return (
    <section aria-labelledby="work-title" className="band bg-band">
      <div className="shell flex flex-col gap-4 pt-10 pb-8">
        <div className="flex min-h-13 flex-wrap items-center justify-between gap-4 max-md:flex-col">
          <SectionHeading id="work-title">Selected work</SectionHeading>
          {canScroll && (
            <div className="flex gap-3.5">
              <button
                type="button"
                aria-label="Scroll to previous projects"
                aria-controls="work-list"
                aria-disabled={edges.start}
                onClick={() => move(-1)}
                className={arrowClass}
              >
                <ChevronLeft aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Scroll to more projects"
                aria-controls="work-list"
                aria-disabled={edges.end}
                onClick={() => move(1)}
                className={arrowClass}
              >
                <ChevronRight aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
        <ul
          id="work-list"
          ref={listRef}
          onScroll={measure}
          className="relative -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-6 overflow-x-auto p-4 pb-6 [scrollbar-color:var(--rule)_transparent] [scrollbar-width:thin]"
        >
          {projects.map((project) => (
            <li
              key={project.title}
              className="flex shrink-0 basis-[min(100%,24rem)] snap-start"
            >
              <ProjectCard {...project} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
