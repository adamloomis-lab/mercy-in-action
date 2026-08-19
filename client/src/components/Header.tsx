import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { Heart, X, ArrowRight, MessageCircle, Phone, Mail } from "lucide-react";
import { media } from "../lib/media";
import { give, phones, primaryNav, secondaryNav } from "../lib/config";

const ALL_NAV = [...primaryNav, ...secondaryNav];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  // Drives the staggered link reveal. Toggled on via a double rAF after the
  // panel opens so the transition reliably re-fires every time (fixes the
  // "reopen shows a blank panel" latch from the old CSS-animation approach).
  const [revealed, setRevealed] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location]);

  // Re-arm the staggered reveal on every open (double rAF so the browser
  // commits the hidden state before transitioning to visible).
  useEffect(() => {
    if (!open) {
      setRevealed(false);
      return;
    }
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => setRevealed(true));
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [open]);

  // Scroll lock + Esc to close while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (p: string) => location === p;

  return (
    <>
      <header
        className="fixed top-0 inset-x-0 z-50 transition-colors duration-300 border-b border-[#C9A84C]/60"
        style={{
          backgroundColor: scrolled ? "rgba(26,26,26,0.97)" : "rgba(26,26,26,0.85)",
          backdropFilter: "blur(8px)",
          WebkitBackdropFilter: "blur(8px)",
        }}
      >
        <div className="container-x flex flex-col items-center py-3 md:py-4">
          {/* Centered logo */}
          <Link href="/" aria-label="Mercy in Action International home">
            <img
              src={media.logo}
              alt="Mercy in Action International"
              className="h-14 md:h-20 w-auto"
            />
          </Link>

          {/* Primary nav row (centered) */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center justify-center flex-wrap gap-x-7 mt-3"
          >
            {primaryNav.map((n) => (
              <Link
                key={n.path}
                href={n.path}
                className={`text-[13px] tracking-[0.18em] uppercase transition-colors duration-200 whitespace-nowrap ${
                  isActive(n.path)
                    ? "text-[#C9A84C]"
                    : "text-white/90 hover:text-[#C9A84C]"
                }`}
              >
                {n.label}
              </Link>
            ))}
          </nav>

          {/* Secondary nav row (Faith / Gospel), smaller + lighter */}
          <nav
            aria-label="Secondary"
            className="hidden lg:flex items-center justify-center gap-x-5 mt-1.5"
          >
            {secondaryNav.map((n) => (
              <Link
                key={n.path}
                href={n.path}
                className={`text-[11px] tracking-[0.2em] uppercase transition-colors duration-200 ${
                  isActive(n.path)
                    ? "text-[#C9A84C]"
                    : "text-white/55 hover:text-[#C9A84C]"
                }`}
              >
                {n.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Donate pill — anchored to the true right edge of the header,
            outside container-x so it doesn't compress the centered logo/nav.
            Solid gold + dark text unambiguously reads as a CTA. */}
        <a
          href={give.general}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden lg:inline-flex items-center gap-2 absolute right-6 top-1/2 -translate-y-1/2
                     text-[12px] tracking-[0.18em] uppercase font-semibold
                     text-[#1a1a1a] bg-[#C9A84C] rounded-full
                     px-5 py-2.5 transition-colors duration-200
                     hover:bg-[#b8963e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A84C]"
        >
          <Heart size={14} strokeWidth={2.25} fill="#1a1a1a" />
          Donate
        </a>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden absolute top-1/2 right-4 -translate-y-1/2 flex flex-col gap-1.5 p-2"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span
            className="block w-6 h-0.5 bg-[#C9A84C] transition-transform duration-300"
            style={{ transform: open ? "rotate(45deg) translate(4px,4px)" : "none" }}
          />
          <span
            className="block w-6 h-0.5 bg-[#C9A84C] transition-opacity duration-300"
            style={{ opacity: open ? 0 : 1 }}
          />
          <span
            className="block w-6 h-0.5 bg-[#C9A84C] transition-transform duration-300"
            style={{ transform: open ? "rotate(-45deg) translate(4px,-4px)" : "none" }}
          />
        </button>
      </header>

      {/* Mobile slide-in menu */}
      <div
        className={`lg:hidden fixed inset-0 z-[60] transition-opacity duration-300 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
      >
        {/* Blurred brand-dark backdrop */}
        <button
          aria-label="Close menu"
          tabIndex={open ? 0 : -1}
          onClick={() => setOpen(false)}
          className="absolute inset-0 w-full h-full"
          style={{
            backgroundColor: "rgba(26,26,26,0.6)",
            backdropFilter: "blur(6px)",
            WebkitBackdropFilter: "blur(6px)",
          }}
        />

        {/* Right slide-in panel */}
        <div
          className={`absolute top-0 right-0 h-full w-[86%] max-w-sm flex flex-col bg-[#1a1a1a] shadow-[0_0_60px_rgba(0,0,0,0.6)] transition-transform duration-300 ease-out ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Header: logo + close */}
          <div className="flex items-center justify-between px-6 pt-6 pb-5 border-b border-[#C9A84C]/25">
            <img src={media.logo} alt="Mercy in Action International" className="h-12 w-auto" />
            <button
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A84C]/40 text-[#C9A84C] transition-colors hover:bg-[#C9A84C] hover:text-[#1a1a1a]"
            >
              <X size={20} />
            </button>
          </div>

          {/* Trust badge with pulsing dot */}
          <div className="px-6 pt-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#C9A84C]/12 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#d8bd6e]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[#C9A84C] opacity-60 animate-gentle-pulse" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C9A84C]" />
              </span>
              Sharing Christ's mercy worldwide
            </span>
          </div>

          {/* Nav links */}
          <nav className="flex-1 overflow-y-auto px-6 py-6">
            <ul className="space-y-1">
              {ALL_NAV.map((n, i) => (
                <li
                  key={n.path}
                  className={`transition-[transform,opacity] duration-[450ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                    revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-[22px]"
                  }`}
                  style={{ transitionDelay: revealed ? `${i * 45}ms` : "0ms" }}
                >
                  <Link
                    href={n.path}
                    className={`group flex items-center justify-between py-3 text-xl font-bold uppercase tracking-[0.06em] border-b border-white/8 transition-colors ${
                      isActive(n.path) ? "text-[#C9A84C]" : "text-white hover:text-[#C9A84C]"
                    }`}
                  >
                    {n.label}
                    <ArrowRight
                      size={18}
                      className="text-[#C9A84C] opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0"
                    />
                  </Link>
                </li>
              ))}
            </ul>

            {/* Primary + secondary actions */}
            <div className="mt-7 space-y-3">
              <a
                href={give.general}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex items-center justify-center gap-2 overflow-hidden rounded-lg bg-[#C9A84C] px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.1em] text-[#1a1a1a]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-white/35 blur-md group-hover:[animation:sheen_0.9s_ease]"
                />
                <Heart size={17} /> Donate
              </a>
              <Link
                href="/contact"
                className="flex items-center justify-center gap-2 rounded-lg border border-[#C9A84C]/60 px-6 py-3 text-sm font-semibold uppercase tracking-[0.1em] text-[#C9A84C] transition-colors hover:bg-[#C9A84C]/10"
              >
                <MessageCircle size={17} /> Contact
              </Link>
            </div>
          </nav>

          {/* Footer contact */}
          <div className="px-6 py-5 border-t border-[#C9A84C]/25 space-y-2.5 text-sm">
            <a
              href={`tel:${phones.lori.tel}`}
              className="flex items-center gap-3 text-white/80 transition-colors hover:text-[#C9A84C]"
            >
              <Phone size={16} className="text-[#C9A84C]" /> {phones.lori.label}
            </a>
            <Link
              href="/contact"
              className="flex items-center gap-3 text-white/80 transition-colors hover:text-[#C9A84C]"
            >
              <Mail size={16} className="text-[#C9A84C]" /> Send us a message
            </Link>
          </div>
        </div>
      </div>

      {/* Spacer so page content isn't hidden under the fixed header (logo h-14 + nav row + padding ≈ 130px desktop, 90px mobile) */}
      <div aria-hidden className="h-[90px] lg:h-[160px]" />
    </>
  );
}
