import { groups } from "../data/skills";
import TechBadges from "./TechBadges";

// One card per group. Cards share a row while each has at least 18rem, then
// wrap, and every row stretches to fill the full width.
export default function Skills() {
  return (
    <div className="flex flex-wrap gap-5">
      {groups.map(({ title, badges }) => (
        <div
          key={title}
          className="flex min-w-0 flex-[1_1_18rem] flex-col card-outline gap-4 bg-ridge p-6 max-md:text-center"
        >
          <h3 className="text-[1.3125rem]">{title}</h3>
          <TechBadges
            names={badges.map((badge) => badge.name)}
            className="max-md:justify-center"
          />
        </div>
      ))}
    </div>
  );
}
