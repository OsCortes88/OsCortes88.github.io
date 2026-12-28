import { groups, projectOnlyBadges } from "../data/skills";
import { badgeUrl } from "../utils/badgeUrl";

const allBadges = [
  ...groups.flatMap((group) => group.badges),
  ...projectOnlyBadges,
];

// Row of badges looked up by name, e.g. <TechBadges names={["React"]} />
export default function TechBadges({ names, className = "" }) {
  const badges = names
    .map((name) => allBadges.find((badge) => badge.name === name))
    .filter(Boolean);

  return (
    <ul className={`flex flex-row flex-wrap gap-2.5 ${className}`}>
      {badges.map((badge) => (
        <li key={badge.name}>
          <img
            src={badgeUrl(badge)}
            alt={badge.name}
            height={28}
            loading="lazy"
            className="block h-7 w-auto rounded-sm ring-1 ring-rule"
          />
        </li>
      ))}
    </ul>
  );
}
