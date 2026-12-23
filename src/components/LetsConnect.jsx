import { EMAIL_URL, GITHUB_URL, LINKEDIN_URL } from "../data/links";
import ButtonLink from "./ButtonLink";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeader";

// The "Contact me" button in the nav bar scrolls here
export default function LetsConnect() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="shell pt-7 pb-14"
    >
      <Reveal className="band card-outline flex flex-wrap items-center justify-between gap-7 glow-center px-[clamp(1.25rem,4vw,2.75rem)] py-10 max-md:justify-center max-md:text-center">
        <div className="flex flex-[1_1_21rem] flex-col gap-3">
          <SectionHeading id="contact-title">Let’s connect</SectionHeading>
          <p className="text-lg">
            Hiring, or have a project in mind? Send me an email.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 max-md:justify-center">
          <ButtonLink to={EMAIL_URL} variant="onBand">
            Email me
          </ButtonLink>
          <ButtonLink to={LINKEDIN_URL} variant="outline">
            LinkedIn
          </ButtonLink>
          <ButtonLink to={GITHUB_URL} variant="outline">
            GitHub
          </ButtonLink>
        </div>
      </Reveal>
    </section>
  );
}
