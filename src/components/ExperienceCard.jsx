export default function ExperienceCard({ company, logo, dates }) {
  return (
    <div className="flex p-5 items-center bg-(--brand-charcoal) rounded-2xl border border-zinc-700 gap-5">
      <img src={logo} alt="" className="rounded-2xl h-15 w-15" />
      <div className="flex flex-col">
        <h3 className="text-2xl">{company}</h3>
        <p className="text-sm sm:text-base">{dates}</p>
      </div>
    </div>
  );
}
