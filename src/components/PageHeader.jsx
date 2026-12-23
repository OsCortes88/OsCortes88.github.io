// Top of the resume and each project page: the ribbon image with the title on a see-through
// card. "above" goes before the title (the breadcrumb), and children go after
// the text. Same look as the top of the Projects page.
export default function PageHeader({ title, intro, above, children }) {
  return (
    <div className="relative overflow-hidden bg-nav">
      {/* Decoration only, so the alt text is empty. On phones it sits at the
          top and fades out behind the card. */}
      <img
        src="/img/backgrounds/ribbons.webp"
        alt=""
        width={2560}
        height={1200}
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover object-[72%_50%] max-md:h-80 max-md:mask-b-from-60%"
      />
      <div className="shell relative py-[clamp(2.5rem,6vw,5rem)] max-md:pt-52">
        <div className="flex max-w-2xl flex-col card gap-5 bg-panel p-[clamp(1.5rem,4vw,2.75rem)] max-md:text-center">
          {above}
          <h1 className="text-[clamp(1.875rem,4vw,2.75rem)]">{title}</h1>
          <p className="max-w-[60ch] text-xl/relaxed">{intro}</p>
          {children}
        </div>
      </div>
    </div>
  );
}
