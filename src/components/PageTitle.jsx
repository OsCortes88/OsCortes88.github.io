import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { NOT_FOUND_TITLE, pages } from "../data/site";

// Keeps the browser tab title right when moving between pages
export default function PageTitle() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.replace(/\/+$/, "") || "/";
    const page = pages.find((page) => page.path === path);
    document.title = page?.title ?? NOT_FOUND_TITLE;
  }, [pathname]);

  return null;
}
