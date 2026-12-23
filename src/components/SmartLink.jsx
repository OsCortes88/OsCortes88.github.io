import { Link } from "react-router-dom";

/**
 * Picks the right kind of link from the address:
 * "/projects" changes page without a reload, "https://..." opens a new tab
 * (and says so to screen readers), "#contact" and "mailto:" stay plain links.
 */
export default function SmartLink({ to, children, ...props }) {
  if (to.startsWith("/")) {
    return (
      <Link to={to} {...props}>
        {children}
      </Link>
    );
  }

  const isExternal = to.startsWith("http");
  const newTab = isExternal
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <a href={to} {...newTab} {...props}>
      {children}
      {isExternal && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}
