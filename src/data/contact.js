// Contact form. Both of these are safe to be public. The Turnstile secret key
// is not: it only goes in the Worker's settings, never in this project.
export const CONTACT_API_URL = import.meta.env.DEV
  ? "http://localhost:8787"
  : "https://oswaldo-contact.oswaldoct2021.workers.dev";
export const TURNSTILE_SITE_KEY = import.meta.env.DEV
  ? "1x00000000000000000000AA" // Cloudflare's test key, always passes
  : "0x4AAAAAAHGxRRd8TqMYM-Ml";
