import Footer from "../components/Footer";
import ProjectCard from "../components/ProjectCard";
import Reveal from "../components/Reveal";
import { projects } from "../data/projects";
import { SLIDE_FROM } from "../data/slideDirections";
import { scrollToSelection } from "../utils/scrollToSelection";

// Page sections, in order. Add one here when you add a group to projects.js.
const sections = [
  { id: "node", title: "Node.js", items: projects.node },
  { id: "c", title: "C++ & Python", items: projects.cAndPython },
  { id: "html", title: "HTML & JS", items: projects.HTMLANdJS },
  { id: "java", title: "Java", items: projects.java },
];

export default function Projects() {
  return (
    <>
      <header>
        <div className="flex flex-col justify-center items-center relative bg-[url('/img/backgrounds/blur.jpg')] bg-cover bg-center min-h-[60vh] md:min-h-[75vh] w-full">
          <div className="absolute inset-0 bg-black/50"></div>

          <Reveal direction={SLIDE_FROM.right}>
            <div className="flex flex-col gap-10 relative z-10 p-8 justify-center items-center min-h-[60vh]">
              <h1 className="text-white text-4xl font-bold text-center">
                Computer Projects
              </h1>

              <div className="flex flex-wrap justify-center gap-3 text-white">
                {sections.map(({ id, title }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => scrollToSelection(id)}
                    className="cursor-pointer bg-blue-500/50 px-6 py-3 rounded hover:bg-blue-600 hover:scale-105 transition"
                  >
                    {title}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </header>

      <main className="flex flex-col items-center pb-10 gap-10 mx-4 sm:mx-10 lg:mx-48">
        {sections.map(({ id, title, items }, index) => {
          // The line colors swap sides on every other section
          const [leftColor, rightColor] =
            index % 2 === 0
              ? ["border-(--brand-red)", "border-(--brand-blue)"]
              : ["border-(--brand-blue)", "border-(--brand-red)"];

          return (
            <Reveal
              key={id}
              className="w-full max-w-4xl mx-auto flex flex-col items-center"
            >
              <section
                id={id}
                className="flex flex-col items-center justify-center"
              >
                <div className="flex items-center justify-center my-8 w-full">
                  <div className={`grow border-t ${leftColor}`}></div>
                  <h2 className="px-6 sm:px-12 md:px-20 text-2xl sm:text-3xl uppercase text-center">
                    {title}
                  </h2>
                  <div className={`grow border-t ${rightColor}`}></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  {items.map((project, i) => (
                    <Reveal
                      key={project.title}
                      direction={i % 2 === 0 ? SLIDE_FROM.left : SLIDE_FROM.right}
                    >
                      <ProjectCard {...project} />
                    </Reveal>
                  ))}
                </div>
              </section>
            </Reveal>
          );
        })}
      </main>

      <Footer />
    </>
  );
}
