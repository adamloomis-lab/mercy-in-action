import { useEffect, useState } from "react";
import { Heart, ArrowRight, MessageCircle } from "lucide-react";
import { Link } from "wouter";
import { give } from "../lib/config";

// Two elevated floating CTAs:
//  - Mobile: a sticky bottom action bar (off-edge capsule, blurred brand-dark
//    backdrop, big shadow) with a glassy "Contact" + a gold PRIMARY "Donate".
//  - Desktop: a scroll-revealed gold pill for Donate (ring + glow-pulse + sheen
//    + arrow nudge).
// Both use the real Stripe donate link (give.general). Reveal after the hero.
export default function FloatingDonateButton() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 300);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* ---- Mobile sticky action bar ---- */}
      <div
        className={`lg:hidden fixed inset-x-3 bottom-3 z-50 transition-all duration-500 ${
          show ? "translate-y-0 opacity-100" : "translate-y-[140%] opacity-0"
        }`}
      >
        <div
          className="flex items-stretch gap-2 rounded-2xl p-2 shadow-[0_18px_50px_-12px_rgba(0,0,0,0.7)] ring-1 ring-white/10"
          style={{
            backgroundColor: "rgba(26,26,26,0.92)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
          }}
        >
          <Link
            href="/contact"
            className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/5 px-4 py-3 text-[13px] font-semibold uppercase tracking-[0.08em] text-white transition-colors active:scale-[0.98]"
          >
            <MessageCircle size={17} /> Contact
          </Link>
          <a
            href={give.general}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex flex-[1.3] items-center justify-center gap-2 overflow-hidden rounded-xl bg-[#C9A84C] px-4 py-3 text-[13px] font-semibold uppercase tracking-[0.08em] text-[#1a1a1a] animate-glow-pulse transition-transform active:scale-[0.98]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-white/35 blur-md group-hover:[animation:sheen_0.9s_ease]"
            />
            <Heart size={17} /> Donate
          </a>
        </div>
      </div>

      {/* ---- Desktop scroll-revealed gold pill ---- */}
      <a
        href={give.general}
        target="_blank"
        rel="noopener noreferrer"
        className={`hidden lg:inline-flex group fixed bottom-6 right-6 z-50 items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#d8bd6e] to-[#c9a84c] px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.08em] text-[#1a1a1a] ring-1 ring-[#a98a37]/60 animate-glow-pulse transition-all duration-500 ${
          show ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0 pointer-events-none"
        }`}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-white/40 blur-md group-hover:[animation:sheen_0.9s_ease]"
        />
        <Heart size={17} /> Donate
        <ArrowRight
          size={16}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      </a>
    </>
  );
}
