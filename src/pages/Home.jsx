import Aurora from "../components/Aurora";
import ButtonLink from "../components/ButtonLink";
import ExperienceCard from "../components/ExperienceCard";
import Footer from "../components/Footer";
import LetsConnect from "../components/LetsConnect";
import Mountains from "../components/Mountains";
import ProjectCarousel from "../components/ProjectCarousel";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeader";
import Skills from "../components/Skills";
import Todo from "../components/Todo";
import { experience } from "../data/experience";
import { RESUME_URL } from "../data/links";
import { workWithMe } from "../data/workWithMe";

const sectionClass = "shell flex flex-col gap-5 py-7";

// Columns still waiting for content only show in `npm run dev`
const workColumns = workWithMe.filter(
  ({ paragraphs }) => paragraphs.length > 0 || import.meta.env.DEV,
);

function Hero() {
  return (
    <div className="night-sky relative overflow-hidden">
      <Aurora />
      <Mountains />

      {/* wrap-reverse puts the photo above the card on small screens */}
      <section className="shell relative pt-12 pb-[clamp(4rem,9vw,8rem)]">
        <div className="card bg-panel p-[clamp(1.5rem,4vw,2.75rem)] flex flex-col items-center gap-6 text-center md:flex-row md:items-center md:justify-between md:gap-12 md:text-left">
          {/* Left / Text Column */}
          <div className="flex min-w-0 flex-1 flex-col gap-6 max-md:items-center">
            <h1 className="text-[clamp(2.125rem,5vw,3.75rem)]">
              Oswaldo Cortes Tinoco
            </h1>

            {/* Mobile Portrait: sits directly under your name inside the card */}
            <img
              src="/img/profile.webp"
              alt="Oswaldo Cortes-Tinoco"
              width={720}
              height={720}
              className="aspect-square w-[clamp(10.625rem,45vw,15rem)] rounded-card object-cover md:hidden"
            />

            <p className="max-w-[60ch] text-xl/relaxed">Software Engineer</p>
            <p className="max-w-[60ch] text-xl/relaxed">
              Building solid and simple systems.
            </p>

            <div className="flex flex-wrap gap-x-4 gap-y-3 max-md:justify-center">
              <ButtonLink to="#projects">See projects</ButtonLink>
              <ButtonLink to={RESUME_URL} variant="outline">
                View resume
              </ButtonLink>
            </div>
          </div>

          {/* Desktop Portrait: sits cleanly on the right side inside the card */}
          <img
            src="/img/profile.webp"
            alt="Oswaldo Cortes-Tinoco"
            width={720}
            height={720}
            className="hidden aspect-square w-[clamp(13rem,24vw,18.125rem)] shrink-0 rounded-card object-cover md:block"
          />
        </div>
      </section>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <ProjectCarousel />

        <div className="py-3">
          <section id="about" className={sectionClass}>
            <Reveal>
              <SectionHeading>About</SectionHeading>
              <p className="py-4 max-w-[65ch] leading-relaxed text-slate-200">
                I work at Digital NEST focused on full stack development. My
                curiosity has led to some amazing opportunities: interning at
                Uber, and contributing to a bulk-import feature for an asset
                manager app this past summer. Right now I'm learning WordPress
                on the side. I'm looking for a team where I can keep growing as
                an engineer while making a positive social impact.
              </p>
            </Reveal>
          </section>

          <section id="experience" className={sectionClass}>
            <Reveal>
              <SectionHeading>Experience</SectionHeading>
            </Reveal>
            {experience.map((job) => (
              <Reveal key={job.company}>
                <ExperienceCard {...job} />
              </Reveal>
            ))}
          </section>

          <section id="skills" className={sectionClass}>
            <Reveal>
              <SectionHeading>Skills</SectionHeading>
            </Reveal>
            <Skills />
          </section>

          <section id="work-with-me" className={sectionClass}>
            <Reveal>
              <SectionHeading>Work with me</SectionHeading>
            </Reveal>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,17.5rem),1fr))] gap-8">
              {workColumns.map(({ title, paragraphs, todo }, i) => (
                <Reveal
                  key={title}
                  delay={i * 100}
                  className="flex flex-col items-start gap-3.5 max-md:items-center max-md:text-center"
                >
                  <h3 className="text-[1.3125rem]">{title}</h3>
                  {paragraphs.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="max-w-[60ch] text-lg text-slate-300"
                    >
                      {paragraph}
                    </p>
                  ))}
                  {todo && <Todo>{todo}</Todo>}
                </Reveal>
              ))}
            </div>
          </section>
        </div>

        <LetsConnect />
      </main>

      <Footer />
    </>
  );
}
