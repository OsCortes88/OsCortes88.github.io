import Todo from "./Todo";

export default function ExperienceCard({ company, logo, dates, role, points }) {
  return (
    <article className="flex flex-wrap gap-x-10 gap-y-4 border-t border-rule pt-5.5">
      <div className="flex flex-[1_1_16rem] items-start gap-4">
        <img
          src={logo}
          alt=""
          width={64}
          height={64}
          className="size-16 shrink-0 rounded-[0.875rem]"
        />
        <div className="flex min-w-0 flex-col gap-1.5">
          <h3 className="text-[1.375rem]">{company}</h3>
          <p>{dates}</p>
        </div>
      </div>

      <div className="flex min-w-0 flex-[2_1_24rem] flex-col items-start gap-3">
        <p className="text-lg font-semibold">{role}</p>
        {points.length > 0 ? (
          <ul className="flex max-w-[60ch] list-disc flex-col gap-2.5 pl-5 text-base text-slate-300">
            {points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        ) : (
          <Todo>what you built, for whom, and what changed because of it</Todo>
        )}
      </div>
    </article>
  );
}
