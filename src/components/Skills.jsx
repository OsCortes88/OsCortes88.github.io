import { groups } from "../data/skills";
import { badgeUrl } from "../utils/badgeUrl";
import { SLIDE_FROM } from "../data/slideDirections";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col gap-6 md:gap-8">
      {groups.map((group) => (
        <div
          key={group.title}
          className="flex flex-col items-center gap-3 md:flex-row md:items-center md:gap-0 skills-group"
        >
          <div className="w-full md:w-1/3 text-center md:text-left md:ml-30">
            <h3 className="text-xl md:text-2xl">{group.title}:</h3>
          </div>

          <ul className="w-full md:w-3/4 flex flex-wrap justify-center md:justify-start gap-5">
            {group.badges.map((badge) => (
              <li key={badge.name}>
                <Reveal direction={SLIDE_FROM.right}>
                  <img
                    src={badgeUrl(badge)}
                    alt={badge.name}
                    height={28}
                    loading="lazy"
                    className="block h-7 w-auto"
                  />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
