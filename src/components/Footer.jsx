import { footerGroups } from "../data/footerLinks";
import SmartLink from "./SmartLink";

// Same background as the nav bar, so the page starts and ends the same way.
// Phones show each group's links in a centered row to keep the footer short.
export default function Footer() {
  return (
    <footer className="bg-nav text-ink">
      <nav
        aria-label="Footer"
        className="shell grid gap-x-8 gap-y-7 py-10 max-md:text-center md:grid-cols-3"
      >
        {footerGroups.map(({ title, icon: Icon, links }) => (
          <div key={title} className="flex flex-col gap-2">
            <h2 className="flex items-center gap-2.5 text-[1.3125rem] max-md:justify-center">
              <Icon
                size={24}
                aria-hidden="true"
                className="shrink-0 text-accent"
              />
              {title}
            </h2>
            {/* On wide screens the links line up with the title, past the icon */}
            <ul className="flex flex-wrap gap-x-6 max-md:justify-center md:flex-col md:pl-[2.125rem]">
              {links.map(({ to, label }) => (
                <li key={label}>
                  <SmartLink
                    to={to}
                    className="inline-flex min-h-11 items-center underline-offset-4 transition-colors hover:text-accent hover:underline"
                  >
                    {label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      <div className="shell">
        <p className="border-t border-rule py-6 text-center text-base text-balance">
          Copyright © {new Date().getFullYear()} Oswaldo Cortes-Tinoco
        </p>
      </div>
    </footer>
  );
}
