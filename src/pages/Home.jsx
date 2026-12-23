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
      <section className="shell relative flex flex-wrap-reverse items-center gap-x-14 gap-y-8 pt-12 pb-[clamp(4rem,9vw,8rem)]">
        <div className="flex min-w-0 flex-[999_1_27.5rem] flex-col card gap-6 bg-panel p-[clamp(1.5rem,4vw,2.75rem)] max-md:text-center">
          <h1 className="text-[clamp(2.125rem,5vw,3.75rem)]">
            I build web apps that give people their time back.
          </h1>
          <p className="max-w-[60ch] text-xl/relaxed">
            Software engineer in Salinas, CA. I work in React and TypeScript at
            Digital NEST, and interned at Uber.
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-3 max-md:justify-center">
            <ButtonLink to="#projects">See projects</ButtonLink>
            <ButtonLink to={RESUME_URL} variant="outline">
              View resume
            </ButtonLink>
          </div>
        </div>
        <img
          src="/img/profile.webp"
          alt="Oswaldo Cortes-Tinoco"
          width={720}
          height={720}
          className="aspect-square w-[clamp(10.625rem,25vw,18.125rem)] rounded-card object-cover max-md:mx-auto"
        />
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
                    <p key={paragraph} className="max-w-[60ch] text-lg">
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
