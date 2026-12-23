import ButtonLink from "../components/ButtonLink";
import Footer from "../components/Footer";
import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeader";
import { RESUME_PDF } from "../data/links";

// False when the browser can't show a PDF inside a page, or is set to download
// PDFs instead. Without this check, just visiting would start a download.
const canShowPdf = navigator.pdfViewerEnabled !== false;

export default function Resume() {
  return (
    <>
      <main>
        <PageHeader
          title="Resume"
          intro="Software engineer - I build web apps in React and TypeScript."
        >
          <div className="flex flex-wrap gap-x-4 gap-y-3 max-md:justify-center">
            <ButtonLink
              to={RESUME_PDF}
              download="Oswaldo-Cortes-Tinoco-Resume.pdf"
              variant="accent"
            >
              Download PDF
            </ButtonLink>
            <ButtonLink to={RESUME_PDF} variant="outline">
              Open in new tab
            </ButtonLink>
          </div>
        </PageHeader>

        <section aria-label="Resume PDF" className="shell pt-10 pb-7">
          {canShowPdf && (
            <Reveal className="mx-auto aspect-[8.5/11] max-w-4xl card max-sm:hidden">
              {/* The part after # hides the viewer's toolbar in Chrome and Edge */}
              <iframe
                src={`${RESUME_PDF}#toolbar=0&view=FitH`}
                title="Resume of Oswaldo Cortes-Tinoco"
                loading="lazy"
                className="size-full rounded-card bg-white"
              />
            </Reveal>
          )}

          {/* A full page is too small to read on a phone, so point to the
              buttons there instead */}
          <Reveal
            className={`flex flex-col items-center card-outline glow-corner gap-2 p-6 text-center ${canShowPdf ? "sm:hidden" : ""}`}
          >
            <SectionHeading>Open my resume</SectionHeading>
            <p className="text-lg">
              Use the buttons above to read it full screen or save a copy.
            </p>
          </Reveal>
        </section>
      </main>

      <Footer />
    </>
  );
}
