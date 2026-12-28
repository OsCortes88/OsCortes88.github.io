import { Menu, X } from "lucide-react";
import { useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { CONTACT_URL } from "../data/links";
import { navLinks } from "../data/navLinks";
import SmartLink from "./SmartLink";

// aria-current is set by NavLink on the page you are on
const linkClass =
  "inline-flex min-h-11 items-center font-semibold underline-offset-4 hover:decoration-3 aria-[current=page]:underline aria-[current=page]:decoration-3";

/**
 * One row on wide screens. Below the md breakpoint (768px) the links move
 * into a menu that the hamburger button opens.
 */
export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef(null);

  const close = () => setIsOpen(false);

  // Escape closes the menu and puts focus back on the button that opened it
  const closeOnEscape = (event) => {
    if (event.key !== "Escape" || !isOpen) return;
    close();
    menuButtonRef.current?.focus();
  };

  return (
    <header onKeyDown={closeOnEscape} className="relative z-40 bg-nav text-ink">
      <div className="shell flex items-center justify-between gap-x-3 py-3.5 md:gap-x-6">
        <Link to="/" onClick={close} className="-ml-1.5 shrink-0">
          <img
            src="/img/icons/logo.svg"
            alt="Oswaldo Cortes-Tinoco"
            width={48}
            height={48}
          />
        </Link>

        {/* Hamburger button with smooth icon rotation/fade */}
        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls="nav-links"
          aria-label="Menu"
          className="relative -mr-2.5 inline-flex size-12 shrink-0 cursor-pointer items-center justify-center md:hidden"
        >
          <Menu
            size={28}
            aria-hidden="true"
            className={`absolute transition-all duration-300 ease-in-out ${
              isOpen
                ? "rotate-90 scale-75 opacity-0"
                : "rotate-0 scale-100 opacity-100"
            }`}
          />
          <X
            size={28}
            aria-hidden="true"
            className={`absolute transition-all duration-300 ease-in-out ${
              isOpen
                ? "rotate-0 scale-100 opacity-100"
                : "-rotate-90 scale-75 opacity-0"
            }`}
          />
        </button>

        {/* Animated Dropdown Wrapper on Mobile / Static Row on Desktop */}
        <nav
          id="nav-links"
          aria-label="Main"
          className={`absolute inset-x-0 top-full grid transition-[grid-template-rows,opacity,visibility] duration-300 ease-in-out md:static md:block ${
            isOpen
              ? "visible grid-rows-[1fr] opacity-100"
              : "invisible grid-rows-[0fr] opacity-0 md:visible md:opacity-100"
          }`}
        >
          <div className="overflow-hidden md:overflow-visible">
            <ul className="flex flex-col items-center gap-3 border-t border-rule bg-nav px-5 pt-4 pb-6 shadow-lg md:flex-row md:gap-x-[clamp(0.875rem,2.4vw,1.75rem)] md:border-0 md:p-0 md:shadow-none">
              {navLinks.map(({ to, label }) => (
                <li key={label}>
                  {to.startsWith("/") ? (
                    <NavLink to={to} onClick={close} className={linkClass}>
                      {label}
                    </NavLink>
                  ) : (
                    <SmartLink to={to} onClick={close} className={linkClass}>
                      {label}
                    </SmartLink>
                  )}
                </li>
              ))}
              <li>
                <SmartLink
                  to={CONTACT_URL}
                  onClick={close}
                  className="inline-flex min-h-12 items-center rounded-full bg-accent px-5 font-semibold text-on-accent transition-colors hover:bg-accent-dark"
                >
                  Contact me
                </SmartLink>
              </li>
            </ul>
          </div>
        </nav>
      </div>
    </header>
  );
}
