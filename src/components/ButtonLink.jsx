import SmartLink from "./SmartLink";

const VARIANTS = {
  solid: "border-ink bg-ink text-page",
  outline: "border-current",
  onBand: "border-band-button bg-band-button text-[#2b2b2b]",
};

export default function ButtonLink({ to, variant = "solid", children }) {
  return (
    <SmartLink
      to={to}
      className={`fill-center inline-flex min-h-12 items-center rounded-button border-2 px-6 font-semibold ${VARIANTS[variant]}`}
    >
      {children}
    </SmartLink>
  );
}
