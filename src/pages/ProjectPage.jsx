import {
  AlertTriangle,
  ChevronLeftIcon,
  ChevronRightIcon,
  Clock,
  Flag,
  HammerIcon,
  Puzzle,
  TrendingUp,
  Users2Icon,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import Footer from "../components/Footer";
import Reveal from "../components/Reveal";
import TechBadges from "../components/TechBadges";
import { projectDeepDives } from "../data/projectDeepDives";
import { SLIDE_FROM } from "../data/slideDirections";
import NotFound from "./NotFound";

const HIGHLIGHT_ICONS = { clock: Clock, users: Users2Icon };

function BulletList({ items }) {
  return (
    <ul className="pt-2 list-disc pl-5 marker:text-blue-500 text-[#b9b9c4]">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function Overview({ heading, icon: Icon, borderColor, paragraphs }) {
  return (
    <div className={`flex flex-col gap-2 border-t-2 pt-5 ${borderColor}`}>
      <h2 className="flex items-center gap-2 text-2xl">
        {heading}
        <Icon />
      </h2>
      {paragraphs.map((paragraph) => (
        <p key={paragraph} className="text-[#b9b9c4]">
          {paragraph}
        </p>
      ))}
    </div>
  );
}

function Highlight({ icon, label, text }) {
  const Icon = HIGHLIGHT_ICONS[icon];

  return (
    <div className="flex flex-col items-start gap-5 p-8 bg-[#101012] border border-zinc-800 rounded-2xl">
      {Icon && (
        <div className="inline-flex bg-linear-to-r from-[#346fee] via-[#A567C7] to-[#f33232] rounded-2xl p-3 text-black">
          <Icon />
        </div>
      )}
      <h3 className="text-2xl text-[#b9b9c4]">{label}</h3>
      <p className="inline-block text-2xl bg-linear-to-r from-[#346fee] via-[#A567C7] to-[#f33232] bg-clip-text text-transparent">
        {text}
      </p>
    </div>
  );
}

// Renders /projects/:slug from the matching entry in projectDeepDives.js
export default function ProjectPage() {
  const { slug } = useParams();
  const index = projectDeepDives.findIndex((project) => project.slug === slug);

  if (index === -1) return <NotFound />;

  const project = projectDeepDives[index];
  const previous = projectDeepDives[index - 1];
  const next = projectDeepDives[index + 1];
  const pathTo = (other) => (other ? `/projects/${other.slug}` : "/projects");

  return (
    // The key resets the video and animations when moving between projects
    <div key={slug}>
      <main className="flex flex-col mx-5 md:mx-25 xl:mx-50 gap-10 m-10">
        <Reveal>
          <div className="flex flex-col gap-5 items-start">
            <Link
              to="/projects"
              className="flex flex-row text-[#b9b9c4] hover:text-blue-400"
            >
              <ChevronLeftIcon />
              All Projects
            </Link>
            <h1 className="text-5xl">{project.title}</h1>
            <p className="text-[#b9b9c4]">{project.intro}</p>
            <TechBadges names={project.tech} />
          </div>
        </Reveal>

        {project.youtubeId && (
          <Reveal>
            <div className="video-container overflow-hidden rounded-2xl">
              <iframe
                src={`https://www.youtube.com/embed/${project.youtubeId}`}
                title={`${project.title} demo video`}
                className="w-full aspect-video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </Reveal>
        )}

        <Reveal direction={SLIDE_FROM.right}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <Overview
              heading="Problem"
              icon={AlertTriangle}
              borderColor="border-t-blue-500"
              paragraphs={project.problem}
            />
            <Overview
              heading="Goal"
              icon={Flag}
              borderColor="border-t-(--brand-purple)"
              paragraphs={project.goal}
            />
            <Overview
              heading="Solution"
              icon={Puzzle}
              borderColor="border-t-(--brand-red)"
              paragraphs={project.solution}
            />
          </div>
        </Reveal>

        <Reveal direction={SLIDE_FROM.right}>
          <div className="grid grid-cols-1 md:grid-cols-2 p-8 gap-6 md:gap-5 justify-center items-center border border-zinc-800 bg-(--brand-charcoal) rounded-2xl">
            <div>
              <h2 className="flex items-center gap-2 text-2xl">
                Result
                <TrendingUp />
              </h2>
              <BulletList items={project.results} />
            </div>

            {project.metric && (
              <div className="flex justify-center">
                <p className="inline-block text-3xl md:text-4xl xl:text-5xl text-center bg-linear-to-r from-[#627AF8] via-[#A567C7] to-[#f33232] bg-clip-text font-bold text-transparent">
                  {project.metric}
                </p>
              </div>
            )}

            {project.highlights && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {project.highlights.map((highlight) => (
                  <Highlight key={highlight.label} {...highlight} />
                ))}
              </div>
            )}
          </div>
        </Reveal>

        <Reveal>
          <div className="flex flex-col gap-5">
            <h2 className="flex items-center gap-2 text-2xl">
              My Contributions <HammerIcon />
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {project.contributions.map(({ area, items }) => (
                <div
                  key={area}
                  className="p-5 border border-zinc-800 bg-(--brand-charcoal) rounded-2xl"
                >
                  <h3>{area}</h3>
                  <BulletList items={items} />
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="pt-5 border-t border-t-zinc-700 flex justify-between items-center">
          <Link
            to={pathTo(previous)}
            className="flex flex-row items-center gap-2 text-[#b9b9c4] hover:text-blue-400 transition-colors"
          >
            <ChevronLeftIcon className="w-5 h-5" />
            Back
          </Link>

          <Link
            to={pathTo(next)}
            className="flex flex-row items-center gap-2 text-[#b9b9c4] hover:text-blue-400 transition-colors"
          >
            Next
            <ChevronRightIcon className="w-5 h-5" />
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
