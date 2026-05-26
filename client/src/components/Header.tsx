import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { media } from "../lib/media";
import { give, primaryNav, secondaryNav } from "../lib/config";

export default function Header({ bannerOpen }: { bannerOpen: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location]);

  const isActive = (p: string) => location === p;

  return (
    <header
      className={`fixed inset-x-0 z-50 h-[90px] flex items-center transition-colors duration-300 ${
        scrolled ? "bg-[#1A1A1A]" : "bg-[#1A1A1A]/90 backdrop-blur"
      }`}
      style={{ top: bannerOpen ? 40 : 0 }}
    >
      <div className="container-x flex items-center justify-between w-full">
        <Link href="/" className="flex items-center">
          <img src={media.logo} alt="Mercy in Action International" className="h-12 w-auto" />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-6">
          <div className="flex flex-col items-end">
            <ul className="flex items-center gap-5">
              {primaryNav.map((n) => (
                <li key={n.path}>
                  <Link
                    href={n.path}
                    className={`text-[13px] uppercase tracking-wider transition-colors ${
                      isActive(n.path) ? "text-[#C9A84C]" : "text-white hover:text-[#C9A84C]"
                    }`}
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="flex items-center gap-4 mt-1">
              {secondaryNav.map((n) => (
                <li key={n.path}>
                  <Link
                    href={n.path}
                    className={`text-[12px] tracking-wide transition-colors ${
                      isActive(n.path) ? "text-[#C9A84C]" : "text-white/50 hover:text-[#C9A84C]"
                    }`}
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <a
            href={give.general}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold !px-5 !py-2.5"
          >
            Donate Now
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          className="lg:hidden text-white"
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden absolute top-[90px] inset-x-0 bg-[#1A1A1A] border-t border-white/10">
          <ul className="flex flex-col py-4">
            {[...primaryNav, ...secondaryNav].map((n) => (
              <li key={n.path}>
                <Link
                  href={n.path}
                  className={`block px-6 py-3 text-sm uppercase tracking-wider ${
                    isActive(n.path) ? "text-[#C9A84C]" : "text-white hover:text-[#C9A84C]"
                  }`}
                >
                  {n.label}
                </Link>
              </li>
            ))}
            <li className="px-6 py-3">
              <a
                href={give.general}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold w-full"
              >
                Donate Now
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
