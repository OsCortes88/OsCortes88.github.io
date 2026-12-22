import Footer from "../components/Footer";
import ProjectCard from "../components/ProjectCard";
import Reveal from "../components/Reveal";
import { projects } from "../data/projects";
import { SLIDE_FROM } from "../data/slideDirections";
import { scrollToSelection } from "../utils/scrollToSelection";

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
                <button
                  type="button"
                  onClick={() => scrollToSelection("node")}
                  className="cursor-pointer bg-blue-500/50 px-6 py-3 rounded hover:bg-blue-600 hover:scale-105 transition"
                >
                  Node.js
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSelection("c")}
                  className="cursor-pointer bg-blue-500/50 px-6 py-3 rounded hover:bg-blue-600 hover:scale-105 transition"
                >
                  C++ & Python
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSelection("html")}
                  className="cursor-pointer bg-blue-500/50 px-6 py-3 rounded hover:bg-blue-600 hover:scale-105 transition"
                >
                  HTML & JS
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSelection("java")}
                  className="cursor-pointer bg-blue-500/50 px-6 py-3 rounded hover:bg-blue-600 hover:scale-105 transition"
                >
                  Java
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </header>

      <main className="flex flex-col items-center pb-10 gap-10 mx-4 sm:mx-10 md:mx-24 lg:mx-48">
        <Reveal className="w-full max-w-4xl mx-auto flex flex-col items-center">
          <section
            id="node"
            className="flex flex-col items-center justify-center"
          >
            <div className="flex items-center justify-center my-8 w-full">
              <div className="grow border-(--brand-red) border-t "></div>

              <h2 className="px-6 sm:px-12 md:px-20  text-2xl sm:text-3xl uppercase text-center">
                Node.js
              </h2>
              <div className="grow border-(--brand-blue) border-t "></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <Reveal direction={SLIDE_FROM.left}>
                <ProjectCard
                  title={projects.node[0].title}
                  description={projects.node[0].description}
                  link={projects.node[0].link}
                  image={projects.node[0].image}
                  date={projects.node[0].date}
                />
              </Reveal>
              <Reveal direction={SLIDE_FROM.right}>
                <ProjectCard
                  title={projects.node[1].title}
                  description={projects.node[1].description}
                  link={projects.node[1].link}
                  image={projects.node[1].image}
                  date={projects.node[1].date}
                />
              </Reveal>
              <Reveal direction={SLIDE_FROM.left}>
                <ProjectCard
                  title={projects.node[2].title}
                  description={projects.node[2].description}
                  link={projects.node[2].link}
                  image={projects.node[2].image}
                  date={projects.node[2].date}
                />
              </Reveal>
              <Reveal direction={SLIDE_FROM.right}>
                <ProjectCard
                  title={projects.node[3].title}
                  description={projects.node[3].description}
                  link={projects.node[3].link}
                  image={projects.node[3].image}
                  date={projects.node[3].date}
                />
              </Reveal>
            </div>
          </section>
        </Reveal>

        <Reveal className="w-full max-w-4xl mx-auto flex flex-col items-center">
          <section
            id="c"
            className=" flex flex-col items-center justify-center "
          >
            <div className="flex items-center justify-center my-8 w-full">
              <div className="grow border-(--brand-blue) border-t "></div>
              <h2 className="px-6 sm:px-12 md:px-20  text-2xl sm:text-3xl uppercase text-center">
                C++ & Python
              </h2>
              <div className="grow border-(--brand-red) border-t "></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <Reveal direction={SLIDE_FROM.left}>
                <ProjectCard
                  title={projects.cAndPython[0].title}
                  description={projects.cAndPython[0].description}
                  link={projects.cAndPython[0].link}
                  image={projects.cAndPython[0].image}
                  date={projects.cAndPython[0].date}
                />
              </Reveal>

              <Reveal direction={SLIDE_FROM.right}>
                <ProjectCard
                  title={projects.cAndPython[1].title}
                  description={projects.cAndPython[1].description}
                  link={projects.cAndPython[1].link}
                  image={projects.cAndPython[1].image}
                  date={projects.cAndPython[1].date}
                />
              </Reveal>
            </div>
          </section>
        </Reveal>

        <Reveal className="w-full max-w-4xl mx-auto flex flex-col items-center">
          <section
            id="html"
            className=" flex flex-col items-center justify-center"
          >
            <div className="flex items-center justify-center my-8 w-full">
              <div className="grow border-(--brand-red) border-t "></div>

              <h2 className="px-6 sm:px-12 md:px-20  text-2xl sm:text-3xl uppercase text-center">
                HTML & JS
              </h2>
              <div className="grow border-(--brand-blue) border-t "></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <Reveal direction={SLIDE_FROM.left}>
                <ProjectCard
                  title={projects.HTMLANdJS[0].title}
                  description={projects.HTMLANdJS[0].description}
                  link={projects.HTMLANdJS[0].link}
                  image={projects.HTMLANdJS[0].image}
                  date={projects.HTMLANdJS[0].date}
                />
              </Reveal>
              <Reveal direction={SLIDE_FROM.right}>
                <ProjectCard
                  title={projects.HTMLANdJS[1].title}
                  description={projects.HTMLANdJS[1].description}
                  link={projects.HTMLANdJS[1].link}
                  image={projects.HTMLANdJS[1].image}
                  date={projects.HTMLANdJS[1].date}
                />
              </Reveal>
            </div>
          </section>
        </Reveal>

        <Reveal className="w-full max-w-4xl mx-auto flex flex-col items-center">
          <section
            id="java"
            className=" flex flex-col items-center justify-center"
          >
            <div className="flex items-center justify-center my-8 w-full">
              <div className="grow border-(--brand-blue) border-t "></div>

              <h2 className="px-6 sm:px-12 md:px-20  text-2xl sm:text-3xl uppercase text-center">
                Java
              </h2>
              <div className="grow border-(--brand-red) border-t "></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <Reveal direction={SLIDE_FROM.left}>
                <ProjectCard
                  title={projects.java[0].title}
                  description={projects.java[0].description}
                  link={projects.java[0].link}
                  image={projects.java[0].image}
                  date={projects.java[0].date}
                />
              </Reveal>

              <Reveal direction={SLIDE_FROM.right}>
                <ProjectCard
                  title={projects.java[1].title}
                  description={projects.java[1].description}
                  link={projects.java[1].link}
                  image={projects.java[1].image}
                  date={projects.java[1].date}
                />
              </Reveal>
            </div>
          </section>
        </Reveal>
      </main>

      <Footer />
    </>
  );
}
