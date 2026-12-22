import { groups } from "../data/skills";
import { badgeUrl } from "../utils/badgeUrl";

const allBadges = groups.flatMap((group) => group.badges);

// Row of badges looked up by name, e.g. <TechBadges names={["React"]} />
export default function TechBadges({ names }) {
  const badges = names
    .map((name) => allBadges.find((badge) => badge.name === name))
    .filter(Boolean);

  return (
    <ul className="flex flex-row flex-wrap gap-5">
      {badges.map((badge) => (
        <li key={badge.name}>
          <img
            src={badgeUrl(badge)}
            alt={badge.name}
            height={28}
            loading="lazy"
            className="block h-7 w-auto"
          />
        </li>
      ))}
    </ul>
  );
}
