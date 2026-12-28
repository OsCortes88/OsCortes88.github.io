import SmartLink from "./SmartLink";

const VARIANTS = {
  solid: "border-ink bg-ink text-page hover:border-current",
  outline: "border-current",
  accent: "border-accent bg-accent text-on-accent hover:border-accent-dark",
  onBand:
    "border-band-button bg-band-button text-[#2b2b2b] hover:border-current",
};

export default function ButtonLink({
  to,
  variant = "solid",
  children,
  ...props
}) {
  return (
    <SmartLink
      to={to}
      {...props}
      className={`inline-flex min-h-12 items-center rounded-button border-2 px-6 font-semibold transition-colors hover:bg-accent-dark hover:text-on-accent ${VARIANTS[variant]}`}
    >
      {children}
    </SmartLink>
  );
}
