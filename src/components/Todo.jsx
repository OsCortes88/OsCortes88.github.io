// Reminder for missing content. Shows in `npm run dev`, never on the live site.
export default function Todo({ children }) {
  if (!import.meta.env.DEV) return null;

  return (
    <span className="inline-block border border-dashed border-ink bg-page px-1.5 text-ink">
      [Add: {children}]
    </span>
  );
}
