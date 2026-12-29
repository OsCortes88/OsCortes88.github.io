import { ArrowUpRight, Download } from "lucide-react";
import ContactForm from "../components/ContactForm";
import Footer from "../components/Footer";
import Reveal from "../components/Reveal";
import SmartLink from "../components/SmartLink";
import { GITHUB_URL, LINKEDIN_URL, RESUME_PDF } from "../data/links";

const otherLinks = [
  { to: LINKEDIN_URL, label: "LinkedIn", icon: ArrowUpRight },
  { to: GITHUB_URL, label: "GitHub", icon: ArrowUpRight },
  {
    to: RESUME_PDF,
    label: "Resume (PDF)",
    icon: Download,
    download: "Oswaldo-Cortes-Tinoco-Resume.pdf",
  },
];

// The ribbon image with the title and links. Below the lg breakpoint it looks
// like PageHeader. From lg up it's a tall panel beside the form, and the
// see-through backdrop covers all of it.
function ContactHeader() {
  return (
    <Reveal className="relative overflow-hidden bg-nav lg:card-outline">
      {/* Decoration only, so the alt text is empty */}
      <img
        src="/img/backgrounds/ribbons.webp"
        alt=""
        width={2560}
        height={1200}
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover object-[72%_50%]"
      />
      <div className="relative shell py-[clamp(2.5rem,6vw,5rem)] lg:h-full lg:bg-panel lg:p-8">
        <div className="flex max-w-2xl flex-col gap-5 max-lg:card max-lg:bg-panel max-lg:p-[clamp(1.5rem,4vw,2.75rem)] max-md:text-center">
          <h1 className="text-[clamp(1.875rem,4vw,2.75rem)] lg:max-xl:text-4xl">
            Contact me
          </h1>
          <p className="max-w-[60ch] text-base/relaxed">
            Hiring, or have a project in mind? Tell me about it.
          </p>
          <p className="text-base">
            English · <span lang="es">Español</span>
          </p>
          <ul className="flex flex-col gap-y-1 gap-x-6 border-t border-bar-before pt-3 md:flex-row md:flex-wrap lg:flex-col">
            {otherLinks.map(({ label, icon: Icon, ...link }) => (
              <li key={label}>
                <SmartLink
                  {...link}
                  className="flex min-h-11 items-center justify-between gap-2 text-base underline-offset-4 transition-colors hover:text-accent hover:underline"
                >
                  {label}
                  <Icon size={20} aria-hidden="true" className="shrink-0" />
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Reveal>
  );
}

export default function Contact() {
  return (
    <>
      <main className="lg:shell lg:grid lg:grid-cols-[2fr_3fr] lg:gap-8 lg:py-10">
        <ContactHeader />

        <Reveal delay={100} className="shell max-lg:pt-10 max-lg:pb-14 lg:px-0">
          {/* No card on phones: its padding would leave the security check
              too little room */}
          <section
            aria-label="Contact form"
            className="sm:card-outline sm:bg-ridge sm:p-8"
          >
            <ContactForm />
          </section>
        </Reveal>
      </main>

      <Footer />
    </>
  );
}
