import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { media } from "../lib/media";
import { give, primaryNav, secondaryNav } from "../lib/config";

const ALL_NAV = [...primaryNav, ...secondaryNav];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location]);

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
        <div className="container-x flex flex-col items-center py-3 md:py-4 relative">
          {/* Centered logo */}
          <Link href="/" aria-label="Mercy in Action International home">
            <img
              src={media.logo}
              alt="Mercy in Action International"
              className="h-14 md:h-20 w-auto"
            />
          </Link>

          {/* Centered nav row */}
          <nav className="hidden lg:flex items-center justify-center flex-wrap gap-x-6 gap-y-1 mt-3">
            {ALL_NAV.map((n) => (
              <Link
                key={n.path}
                href={n.path}
                className={`text-[12px] tracking-[0.18em] uppercase transition-colors duration-200 ${
                  isActive(n.path) ? "text-[#C9A84C]" : "text-white/85 hover:text-[#C9A84C]"
                }`}
              >
                {n.label}
              </Link>
            ))}
            <a
              href={give.general}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[12px] tracking-[0.18em] uppercase px-4 py-1.5 ml-2 transition-colors duration-200 hover:bg-[#C9A84C] hover:text-[#1a1a1a]"
              style={{ color: "#C9A84C", border: "1px solid #C9A84C" }}
            >
              Donate
            </a>
          </nav>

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
        </div>
      </header>

      {/* Mobile full-screen overlay */}
      {open && (
        <div
          className="lg:hidden fixed inset-0 z-40 flex flex-col items-center justify-center gap-6 pt-20"
          style={{ backgroundColor: "rgba(26,26,26,0.97)" }}
        >
          {ALL_NAV.map((n) => (
            <Link
              key={n.path}
              href={n.path}
              className={`text-lg uppercase tracking-[0.2em] ${
                isActive(n.path) ? "text-[#C9A84C]" : "text-white hover:text-[#C9A84C]"
              }`}
            >
              {n.label}
            </Link>
          ))}
          <a
            href={give.general}
            target="_blank"
            rel="noopener noreferrer"
            className="text-base uppercase tracking-[0.2em] px-6 py-2 mt-2 border border-[#C9A84C] text-[#C9A84C]"
          >
            Donate
          </a>
        </div>
      )}

      {/* Spacer so page content isn't hidden under the fixed header (logo h-14 + nav row + padding ≈ 130px desktop, 90px mobile) */}
      <div aria-hidden className="h-[90px] lg:h-[160px]" />
    </>
  );
}
