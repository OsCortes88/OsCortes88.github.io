import { Link } from "react-router-dom";

/**
 * Picks the right kind of link from the address:
 * "/projects" changes page without a reload, "https://..." opens a new tab
 * (and says so to screen readers), "#contact" and "mailto:" stay plain links.
 * Files like "/resume.pdf" aren't pages, so they open in a new tab too, or
 * save when you pass "download".
 */
export default function SmartLink({ to, children, ...props }) {
  const isFile = /^\/.*\.\w+$/.test(to);

  if (to.startsWith("/") && !isFile) {
    return (
      <Link to={to} {...props}>
        {children}
      </Link>
    );
  }

  const opensNewTab = to.startsWith("http") || (isFile && !props.download);
  const newTab = opensNewTab
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <a href={to} {...newTab} {...props}>
      {children}
      {opensNewTab && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}
