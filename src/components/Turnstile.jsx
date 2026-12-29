import { useEffect, useRef, useState } from "react";
import { TURNSTILE_SITE_KEY } from "../data/contact";

const SCRIPT_URL =
  "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

// Cloudflare's wide widget can't get narrower than this
const MIN_WIDE_WIDTH = 300;

// Loads Cloudflare's script the first time a form needs it, then reuses it
let scriptPromise;
function loadTurnstile() {
  scriptPromise ??= new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = SCRIPT_URL;
    script.async = true;
    script.onload = () => resolve(window.turnstile);
    script.onerror = () => {
      script.remove();
      scriptPromise = undefined; // so the next visit can try again
      reject(new Error("Turnstile didn't load"));
    };
    document.head.append(script);
  });
  return scriptPromise;
}

/**
 * Cloudflare's "are you human" check. Fills the width it is given, or uses the
 * small square version when there is under 300px of space.
 *
 * onToken gets the token to send with the form, or "" when it expires.
 * onError runs when the check can't load or fails. Pass functions that stay
 * the same between renders (like a state setter), or the check restarts.
 */
export default function Turnstile({ onToken, onError }) {
  const boxRef = useRef(null);
  const [size, setSize] = useState(null);

  // Measure the space, and again when the phone rotates or the window changes
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const isWide = entry.contentRect.width >= MIN_WIDE_WIDTH;
      setSize(isWide ? "flexible" : "compact");
    });
    observer.observe(boxRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!size) return;
    let widgetId;
    let isGone = false;

    loadTurnstile()
      .then((turnstile) => {
        if (isGone) return;
        widgetId = turnstile.render(boxRef.current, {
          sitekey: TURNSTILE_SITE_KEY,
          size,
          theme: "dark",
          action: "contact",
          callback: onToken,
          "expired-callback": () => onToken(""),
          "error-callback": () => onError(true),
        });
      })
      .catch(() => !isGone && onError(true));

    return () => {
      isGone = true;
      onToken("");
      if (widgetId) window.turnstile.remove(widgetId);
    };
  }, [size, onToken, onError]);

  // Saves the widget's space, so the button below doesn't jump when it loads
  return (
    <div
      ref={boxRef}
      className={`w-full ${size === "compact" ? "min-h-35" : "min-h-16.25"}`}
    />
  );
}
