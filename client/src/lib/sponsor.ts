// Sponsoring a child goes through the office's books first: they email the
// office who chose which child, and hold that child so two people can't both
// pay for the same one. /api/sponsor is passed on to the books in netlify.toml.
const API = "/api/sponsor";

const digits = (id: string) => id.replace(/\D/g, "");

/** Which of these children already have a sponsor or are on hold. Null when the books can't be reached. */
export async function fetchTaken(ids: string[]): Promise<string[] | null> {
  try {
    const res = await fetch(`${API}?children=${ids.map(digits).join(",")}`);
    if (!res.ok) return null;
    const data = (await res.json()) as { taken?: unknown };
    if (!Array.isArray(data.taken)) return null;
    const taken = data.taken.map(String);
    return ids.filter((id) => taken.includes(digits(id)));
  } catch {
    return null;
  }
}

export type SponsorResult = "held" | "taken" | "failed";

export async function requestSponsor(input: { child: string; name: string; email: string; phone: string; website: string }): Promise<SponsorResult> {
  try {
    const res = await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...input, child: digits(input.child) }),
    });
    if (res.status === 409) return "taken";
    if (!res.ok) return "failed";
    const data = (await res.json()) as { held?: boolean };
    return data.held === true ? "held" : "failed";
  } catch {
    return "failed";
  }
}

/** The Stripe page, tagged with the child's number so the payment says who it is for. */
export const payLink = (link: string, id: string) => `${link}?client_reference_id=child-${digits(id)}`;
