import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * React Router keeps the scroll position when you change pages, so a link
 * near the bottom of Home would open the next page halfway down. This resets
 * it on every navigation, so clicking the same link twice works too. If the URL has a #hash (e.g. /about#filmography),
 * it scrolls to that element instead. Renders nothing.
 */
export default function ScrollToTop() {
  const { key, hash } = useLocation();

  useLayoutEffect(() => {
    if (hash) {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    // "instant" overrides the smooth scrolling set on <html>. A smooth scroll
    // would glide past every <Reveal> on the new page and use them all up.
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [key, hash]);

  return null;
}
