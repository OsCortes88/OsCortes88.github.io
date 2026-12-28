// Snowy ridge along the bottom of the hero. The front range is the same color
// as the top of the next section, so the two join up.
export default function Mountains() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 160"
      preserveAspectRatio="none"
      className="absolute inset-x-0 bottom-0 block h-[clamp(4rem,11vw,10rem)] w-full"
    >
      <path
        className="fill-ridge"
        d="M0 160V92l70-30 58 22 96-58 74 44 60-26 88 52 92-70 66 34 84-52 78 60 70-30 96 46 86-66 72 38 90-54 84 62 76-34 100 40v90z"
      />
      <path
        className="fill-band"
        d="M0 161v-38l110-34 84 26 120-46 96 40 104-24 118 38 130-52 92 36 126-28 104 40 118-46 98 34 140-30v84z"
      />
    </svg>
  );
}
