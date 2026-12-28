import ButtonLink from "./ButtonLink";
import TechBadges from "./TechBadges";

// One card in the "Selected work" row. Same order as the Home carousel:
// title, image, description, button.
export default function ProjectCard({
  title,
  headline,
  summary,
  tech,
  link,
  image,
  alt,
}) {
  const isCaseStudy = link.startsWith("/");

  return (
    <article className="flex w-full flex-col card gap-4 bg-page p-5.5 text-ink max-md:items-center">
      <h3 className="text-[1.5rem]">{title}</h3>
      <img
        src={image}
        alt={alt}
        loading="lazy"
        className="aspect-video w-full rounded-card border border-ink/40 object-cover object-top-left"
      />
      <p className="text-base text-slate-200">{headline}</p>
      <p className="text-base text-slate-200">{summary}</p>
      <TechBadges names={tech} />
      <div className="mt-auto pt-2">
        <ButtonLink to={link} variant="accent">
          {isCaseStudy ? "Learn More" : "See the code"}
          <span className="sr-only">: {title}</span>
        </ButtonLink>
      </div>
    </article>
  );
}
