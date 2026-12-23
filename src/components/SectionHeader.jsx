// Pass a lucide icon as "icon" to show it to the left of the text
export default function SectionHeading({ id, icon: Icon, children }) {
  return (
    <h2
      id={id}
      className="flex items-center gap-2.5 text-[clamp(1.625rem,3vw,2.125rem)] max-md:justify-center max-md:text-center"
    >
      {Icon && (
        <Icon size={28} aria-hidden="true" className="shrink-0 text-accent" />
      )}
      {children}
    </h2>
  );
}
