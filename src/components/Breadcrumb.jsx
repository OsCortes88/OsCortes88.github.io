import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const linkClass =
  "inline-flex min-h-11 items-center underline underline-offset-4 hover:decoration-3";

export default function Breadcrumb({ current }) {
  return (
    <nav aria-label="Breadcrumb" className="w-full">
      <ol className="flex items-center justify-start gap-x-2 max-md:justify-center">
        <li className="inline-flex shrink-0 items-center gap-2">
          <Link to="/projects" className={linkClass}>
            Projects
          </Link>
        </li>
        <li className="flex min-w-0 items-center gap-2">
          <ChevronRight size={16} className="shrink-0" aria-hidden="true" />
          <span aria-current="page" className="truncate" title={current}>
            {current}
          </span>
        </li>
      </ol>
    </nav>
  );
}
