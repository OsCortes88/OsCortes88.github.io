import { Menu, X } from "lucide-react";
import { useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { navLinks } from "../data/navLinks";

// border-current gives the line the same color as the link's text
const linkClass = ({ isActive }) =>
  `inline-block border-b-2 py-1 transition-colors ${
    isActive
      ? "border-blue-400"
      : "border-transparent hover:text-blue-400"
  }`;

/**
 * Below the md breakpoint (768px) the links sit in a menu behind a hamburger
 * button. From md up they are always visible and the button is hidden.
 */
export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef(null);
  const close = () => setIsOpen(false);

  const closeOnEscape = (event) => {
    if (event.key === "Escape" && isOpen) {
      close();
      buttonRef.current?.focus();
    }
  };

  return (
    <nav
      aria-label="Main"
      onKeyDown={closeOnEscape}
      className="relative z-40 flex items-center justify-between px-4 md:px-12 py-5 bg-black border-b border-b-zinc-700 text-white"
    >
      <Link to="/" onClick={close}>
        <img
          className="object-cover h-10"
          src="/img/icons/initials.png"
          alt="Oswaldo Cortes-Tinoco, home"
        />
      </Link>

      <button
        ref={buttonRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls="nav-links"
        aria-label="Menu"
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden flex items-center justify-center size-10 cursor-pointer hover:text-blue-400"
      >
        {isOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      <ul
        id="nav-links"
        className={`${isOpen ? "flex" : "hidden"} absolute items-center inset-x-0 top-full flex-col gap-4 px-4 py-5 bg-black border-b border-b-zinc-700 md:static md:flex md:flex-row md:gap-6 md:p-0 md:border-0`}
      >
        {navLinks.map(({ to, label }) => (
          <li key={to}>
            <NavLink to={to} onClick={close} className={linkClass}>
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
