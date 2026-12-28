import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { NOT_FOUND_TITLE, pages } from "../data/site";

/**
 * Keeps the browser tab title right when moving between pages, and has screen
 * readers read it out. React Router swaps the page without a reload, so they
 * wouldn't notice the change on their own.
 */
export default function PageTitle() {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/+$/, "") || "/";
  const title =
    pages.find((page) => page.path === path)?.title ?? NOT_FOUND_TITLE;

  const statusRef = useRef(null);
  const lastTitle = useRef(title);

  useEffect(() => {
    document.title = title;
    // Screen readers already read the title of the first page as it loads
    if (lastTitle.current === title) return;
    lastTitle.current = title;
    statusRef.current.textContent = title;
  }, [title]);

  return <p ref={statusRef} role="status" className="sr-only" />;
}
