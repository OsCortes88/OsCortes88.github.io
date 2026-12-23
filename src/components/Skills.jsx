import { groups } from "../data/skills";
import Reveal from "./Reveal";
import TechBadges from "./TechBadges";

// One card per group. Cards share a row while each has at least 18rem, then
// wrap, and every row stretches to fill the full width.
export default function Skills() {
  return (
    <div className="flex flex-wrap gap-5">
      {groups.map(({ title, icon: Icon, badges }, i) => (
        <Reveal
          key={title}
          delay={i * 100}
          className="flex min-w-0 flex-[1_1_18rem] flex-col card-outline glow-corner gap-4 p-6"
        >
          <h3 className="flex items-center gap-2.5 text-[1.3125rem] max-md:justify-center">
            <Icon
              size={24}
              aria-hidden="true"
              className="shrink-0 text-accent"
            />
            {title}
          </h3>
          <TechBadges
            names={badges.map((badge) => badge.name)}
            className="max-md:justify-center"
          />
        </Reveal>
      ))}
    </div>
  );
}
