import { useEffect, useState } from "react";
import { Link } from "wouter";

const STORAGE_KEY = "cookie-consent";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      const timer = setTimeout(() => setVisible(true), 700);
      return () => clearTimeout(timer);
    }
  }, []);

  if (!visible) return null;

  const respond = (choice: "accepted" | "declined") => {
    localStorage.setItem(STORAGE_KEY, choice);
    // Trackers in index.html wait for consent; start them now.
    if (choice === "accepted") (window as unknown as { loadTrackers?: () => void }).loadTrackers?.();
    setVisible(false);
  };

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="fixed bottom-3 left-3 right-3 z-50 mx-auto max-w-2xl rounded-lg bg-[#1A1A1A] border border-white/10 shadow-2xl px-5 py-4 flex flex-col sm:flex-row sm:items-center gap-4"
    >
      <p className="text-sm text-white/80 flex-1 leading-relaxed">
        This site uses cookies to keep things running smoothly. We never sell
        your data.{" "}
        <Link href="/privacy" className="text-[#C9A84C] underline underline-offset-2 hover:text-[#d4b96a] transition-colors">
          Privacy Policy
        </Link>
      </p>
      <div className="flex gap-3 shrink-0">
        <button
          onClick={() => respond("declined")}
          className="text-sm text-white/50 hover:text-white/80 transition-colors px-3 py-1.5"
        >
          No Thanks
        </button>
        <button
          onClick={() => respond("accepted")}
          className="text-sm font-semibold bg-[#C9A84C] hover:bg-[#d4b96a] text-[#1A1A1A] rounded px-4 py-1.5 transition-colors"
        >
          Accept
        </button>
      </div>
    </div>
  );
}
