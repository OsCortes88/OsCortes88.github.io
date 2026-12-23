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
    <details className="group border-b border-rule expand-details">
      <summary className="flex cursor-pointer list-none hover:text-accent items-center gap-4 py-4 [&::-webkit-details-marker]:hidden">
        <span className="flex grow flex-wrap items-baseline gap-x-6 gap-y-1">
          <h3 className="flex-[1_1_15rem] text-[1.3125rem]">{title}</h3>
          <span className="flex-[2_1_18rem]">{headline}</span>
          <span>{year}</span>
        </span>
        <ChevronDown
          aria-hidden="true"
          className="shrink-0 transition-transform duration-400 group-open:rotate-180"
        />
      </summary>
      <div className="min-h-0 overflow-y-clip">
        <div className="flex flex-wrap items-start gap-x-10 gap-y-5 pt-4 pb-8">
          <img
            src={image}
            alt={alt}
            loading="lazy"
            className="aspect-16/9 min-w-0 flex-[1_1_18rem] rounded-card border border-rule object-cover"
          />
          <div className="flex flex-[2_1_20rem] flex-col items-start gap-4">
            <p className="max-w-[60ch] text-lg">{summary}</p>
            <TechBadges names={tech} />
            <SmartLink
              to={link}
              className="inline-flex min-h-11 items-center underline underline-offset-4 hover:decoration-3"
            >
              See the code on GitHub
            </SmartLink>
          </div>
        </div>
      </div>
    </details>
  );
}
