export default function SectionHeading({ id, children }) {
  return (
    <h2
      id={id}
      className="text-[clamp(1.625rem,3vw,2.125rem)] max-md:text-center"
    >
      {children}
    </h2>
  );
}
