/**
 * Before and after bars. Each width is its minutes compared with the longest.
 * The outline uses the text color, so it works on any background.
 */
export default function Bars({ bars }) {
  const longest = Math.max(...bars.map((bar) => bar.minutes));

  return (
    <dl className="flex flex-col gap-4.5">
      {bars.map(({ label, value, minutes }) => (
        <div key={label} className="flex flex-wrap justify-between gap-x-3">
          <dt className="text-base">{label}</dt>
          <dd className="text-base font-semibold">{value}</dd>
          <dd aria-hidden="true" className="mt-2 basis-full">
            <div
              style={{ width: `${(minutes / longest) * 100}%` }}
              className={`h-7.5 rounded-lg border-2 border-current ${
                minutes === longest ? "bg-bar-before" : "bg-bar-after"
              }`}
            />
          </dd>
        </div>
      ))}
    </dl>
  );
}
