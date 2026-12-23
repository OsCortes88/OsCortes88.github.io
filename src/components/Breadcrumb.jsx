import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const linkClass =
  "inline-flex min-h-11 items-center underline underline-offset-4 hover:decoration-3";

export default function Breadcrumb({ current }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-2 max-md:justify-center">
        <li>
          <Link to="/" className={linkClass}>
            Home
          </Link>
        </li>
        <li className="inline-flex items-center gap-2">
          <ChevronRight size={16} aria-hidden="true" />
          <Link to="/projects" className={linkClass}>
            Projects
          </Link>
        </li>
        <li className="inline-flex items-center gap-2">
          <ChevronRight size={16} aria-hidden="true" />
          <span aria-current="page">{current}</span>
        </li>
      </ol>
    </nav>
  );
}
