import {
  ArrowLeft,
  ArrowRight,
  CircleAlert,
  Hammer,
  Lightbulb,
  NotebookPen,
  Settings,
  TrendingUp,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import Bars from "../components/Bars";
import Breadcrumb from "../components/Breadcrumb";
import ButtonLink from "../components/ButtonLink";
import Footer from "../components/Footer";
import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeader";
import TechBadges from "../components/TechBadges";
import Todo from "../components/Todo";
import VideoPlayer from "../components/projects/VideoPlayer";
import { projectDeepDives } from "../data/projectDeepDives";
import NotFound from "./NotFound";

const bulletClass =
  "flex max-w-[60ch] list-disc flex-col gap-2.5 pl-5 text-lg marker:text-accent";
const cardClass =
  "flex flex-col card gap-4 bg-page p-[clamp(1.25rem,3vw,2rem)] text-ink";

// Anything without text only shows in `npm run dev`, as a reminder
const isReady = ({ text, answer }) =>
  Boolean(text || answer) || import.meta.env.DEV;

// Heading on the left, content on the right
function SplitSection({ title, icon, children }) {
  return (
    <Reveal as="section" className="shell flex flex-wrap gap-x-10 gap-y-5 py-7">
      <div className="flex-[1_1_16rem]">
        <SectionHeading icon={icon}>{title}</SectionHeading>
      </div>
      <div className="flex min-w-0 flex-[2_1_24rem] flex-col items-start gap-4">
        {children}
      </div>
    </Reveal>
  );
}

function PagerLink({ project, direction }) {
  const isNext = direction === "Next";

  return (
    <Link
      to={`/projects/${project.slug}`}
      aria-label={`${direction} project: ${project.title}`}
      className={`group flex flex-col gap-2 ${isNext ? "ml-auto items-end" : "items-start"}`}
    >
      <span className="inline-flex min-h-12 items-center gap-2.5 rounded-full border-2 border-current px-5 font-semibold transition-colors group-hover:bg-accent-dark group-hover:text-on-accent">
        {!isNext && <ArrowLeft size={18} aria-hidden="true" />}
        {direction}
        {isNext && <ArrowRight size={18} aria-hidden="true" />}
      </span>
      <span className="text-xl">{project.title}</span>
    </Link>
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
  const facts = project.facts.filter(isReady);
  const notes = project.notes
    .map((note) => ({ ...note, items: note.items.filter(isReady) }))
    .filter((note) => note.items.length > 0);

  return (
    // The key resets the video when moving between projects
    <div key={slug}>
      <main>
        <PageHeader
          title={project.headline}
          intro={project.intro}
          above={<Breadcrumb current={project.title} />}
        >
          {project.demoUrl && (
            <div>
              <ButtonLink to={project.demoUrl} variant="accent">
                View demo
              </ButtonLink>
            </div>
          )}
        </PageHeader>

        <section
          aria-label="Overview"
          className="shell flex flex-col gap-6 pt-10 pb-10"
        >
          <Reveal>
            <TechBadges
              names={project.tech}
              className="max-md:justify-center"
            />
          </Reveal>
          {project.youtubeId && (
            <Reveal className="aspect-video w-full card">
              <VideoPlayer
                youtubeId={project.youtubeId}
                title={`${project.title} demo`}
                thumbnail={project.poster}
              />
            </Reveal>
          )}
          <Reveal
            as="dl"
            className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,14rem),1fr))] gap-6 max-md:text-center"
          >
            {facts.map(({ label, text, todo }) => (
              <div key={label} className="flex flex-col gap-1">
                <dt className="text-accent">{label}</dt>
                <dd className="text-lg">{text || <Todo>{todo}</Todo>}</dd>
              </div>
            ))}
          </Reveal>
        </section>

        <div className="band bg-band">
          <div className="shell grid gap-6 py-10 md:grid-cols-2">
            <Reveal as="section" className={cardClass}>
              <SectionHeading icon={CircleAlert}>The problem</SectionHeading>
              {project.problem.map((paragraph) => (
                <p key={paragraph} className="max-w-[60ch] text-lg">
                  {paragraph}
                </p>
              ))}
            </Reveal>
            {project.solution && (
              <Reveal as="section" delay={100} className={cardClass}>
                <SectionHeading icon={Lightbulb}>The solution</SectionHeading>
                {project.solution.map((paragraph) => (
                  <p key={paragraph} className="max-w-[60ch] text-lg">
                    {paragraph}
                  </p>
                ))}
              </Reveal>
            )}
            <Reveal
              as="section"
              className={`${cardClass} ${project.solution ? "md:col-span-2" : ""}`}
            >
              <SectionHeading icon={TrendingUp}>The result</SectionHeading>
              {project.bars && <Bars bars={project.bars} />}
              {project.results.length > 0 && (
                <ul className={bulletClass}>
                  {project.results.map((result) => (
                    <li key={result}>{result}</li>
                  ))}
                </ul>
              )}
              {project.resultsTodo && (
                <p>
                  <Todo>{project.resultsTodo}</Todo>
                </p>
              )}
            </Reveal>
          </div>
        </div>

        <div className="pt-3">
          {project.steps && (
            <section className="shell flex flex-col gap-5 py-7">
              <Reveal>
                <SectionHeading icon={Settings}>How it works</SectionHeading>
              </Reveal>
              <ol className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,13rem),1fr))] gap-5">
                {project.steps.map(({ title, text }, i) => (
                  <Reveal
                    as="li"
                    key={title}
                    delay={i * 100}
                    className="flex flex-col card-outline glow-corner gap-2 p-6 max-md:text-center"
                  >
                    <h3 className="text-[1.3125rem]">
                      {i + 1}. {title}
                    </h3>
                    <p>{text}</p>
                  </Reveal>
                ))}
              </ol>
            </section>
          )}

          <SplitSection title="What I built" icon={Hammer}>
            <ul className={bulletClass}>
              {project.built.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </SplitSection>

          {notes.map(({ title, items }) => (
            <SplitSection key={title} title={title} icon={NotebookPen}>
              {items.map(({ question, answer, todo }) => (
                <div
                  key={todo ?? answer}
                  className="flex flex-col items-start gap-2"
                >
                  {question && <h3 className="text-[1.3125rem]">{question}</h3>}
                  {answer ? (
                    <p className="max-w-[60ch] text-lg">{answer}</p>
                  ) : (
                    <Todo>{todo}</Todo>
                  )}
                </div>
              ))}
            </SplitSection>
          ))}

          <nav aria-label="More projects" className="shell py-7">
            <Reveal className="flex flex-wrap justify-between gap-6 border-t border-rule pt-7">
              {previous && (
                <PagerLink project={previous} direction="Previous" />
              )}
              {next && <PagerLink project={next} direction="Next" />}
            </Reveal>
          </nav>
        </div>
      </main>

      <Footer />
    </div>
  );
}
