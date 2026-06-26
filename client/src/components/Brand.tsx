import type { ReactNode } from "react";

/**
 * Brand mention wrapper: renders ALL CAPS + bold + italic per brand guideline.
 * Use for every visible occurrence of "Mercy in Action International",
 * "Mercy in Action", or "MIA".
 */
export default function Brand({ children }: { children: ReactNode }) {
  return <span className="brand">{children}</span>;
}
