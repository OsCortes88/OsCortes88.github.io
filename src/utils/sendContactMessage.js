import { CONTACT_API_URL } from "../data/contact";

/** Sends the form to the Worker. Throws if it wasn't accepted. */
export async function sendContactMessage(fields) {
  const response = await fetch(CONTACT_API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(fields),
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok)
    throw new Error(`Contact Worker responded ${response.status}`);
}
