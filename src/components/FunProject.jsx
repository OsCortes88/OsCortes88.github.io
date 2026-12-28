import { ChevronDown } from "lucide-react";
import SmartLink from "./SmartLink";
import TechBadges from "./TechBadges";

// One row of the "Just for fun" list. <details> opens and closes on its own,
// with keyboard and screen reader support, so it needs no state.
// The opening animation is the "expand-details" utility in index.css.
export default function FunProject({
  title,
  headline,
  summary,
  year,
  tech,
  link,
  image,
  alt,
}) {
  return (
    <details className="group border-b border-rule expand-details transition-colors hover:bg-white/3">
      <summary className="cursor-pointer list-none py-6 px-2 transition-colors hover:text-accent [&::-webkit-details-marker]:hidden">
        {/* Top Row: [Title (remaining space)] | [Year Pill (auto width)] | [Chevron] */}
        <div className="flex items-start justify-between gap-3 md:items-center md:gap-6">
          {/* Title column: takes remaining space and wraps cleanly without pushing the year */}
          <h3 className="min-w-0 flex-1 text-[1.1875rem] leading-snug font-semibold tracking-tight text-white sm:text-[1.25rem] md:flex-[1_1_15rem] md:text-[1.3125rem]">
            {title}
          </h3>

          {/* Center Column (Desktop Only): Description */}
          <span className="hidden text-base leading-relaxed text-slate-200 md:block md:flex-[2_1_18rem]">
            {headline}
          </span>

          {/* Right Column: Year Pill (takes only its necessary width) + Chevron */}
          <div className="mt-0.5 flex shrink-0 items-center gap-3 md:mt-0 md:gap-6">
            <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-xs font-medium text-slate-400 tabular-nums md:px-3 md:py-1">
              {year}
            </span>
            <ChevronDown
              aria-hidden="true"
              className="shrink-0 text-slate-300 transition-transform duration-300 group-hover:text-white group-open:rotate-180"
            />
          </div>
        </div>

        {/* Second Row (Mobile Only): Full-width Description underneath */}
        <p className="mt-2 pr-8 text-sm leading-relaxed text-slate-200 md:hidden">
          {headline}
        </p>
      </summary>

      <div className="min-h-0 overflow-y-clip px-2">
        <div className="flex flex-wrap items-start gap-x-10 gap-y-5 pt-2 pb-8">
          <img
            src={image}
            alt={alt}
            loading="lazy"
            className="aspect-video min-w-0 flex-[1_1_18rem] rounded-card border border-rule object-cover"
          />
          <div className="flex flex-[2_1_20rem] flex-col items-start gap-4">
            <p className="max-w-[60ch] text-base leading-relaxed text-slate-300 md:text-lg">
              {summary}
            </p>
            <TechBadges names={tech} />
            <SmartLink
              to={link}
              className="inline-flex min-h-11 text-slate-300 items-center underline underline-offset-4 hover:decoration-3"
            >
              See the code on GitHub
            </SmartLink>
          </div>
        </div>
      </div>
    </details>
  );
}
