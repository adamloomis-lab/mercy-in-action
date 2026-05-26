import { Link } from "wouter";
import { media } from "../lib/media";
import { give, phones } from "../lib/config";

const quickLinks = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Kenya — MCDC", path: "/kenya-mcdc" },
  { label: "Kenya — Maasai", path: "/kenya-maasai" },
  { label: "Global Outreach", path: "/global-outreach" },
  { label: "Give / Partner", path: "/give" },
  { label: "Sponsor a Child", path: "/sponsor-a-child" },
  { label: "Contact", path: "/contact" },
  { label: "Faith", path: "/faith" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-[#1A1A1A] text-white/80">
      <div className="container-x section-padding !py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Col 1 */}
          <div>
            <img src={media.logo} alt="Mercy in Action International" className="h-14 w-auto" />
            <p className="mt-5 text-sm leading-relaxed text-white/60">
              Feeding the hungry, educating children, planting churches, and sharing
              the hope that Jesus is Lord in some of the hardest places on earth.
            </p>
          </div>

          {/* Col 2 */}
          <div>
            <h4 className="text-[#C9A84C] font-bold text-sm uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              {quickLinks.map((l) => (
                <li key={l.path}>
                  <Link href={l.path} className="hover:text-[#C9A84C] transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h4 className="text-[#C9A84C] font-bold text-sm uppercase tracking-wider mb-4">
              Give
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href={give.general} target="_blank" rel="noopener noreferrer" className="hover:text-[#C9A84C] transition-colors">
                  General Donation
                </a>
              </li>
              <li>
                <Link href="/sponsor-a-child" className="hover:text-[#C9A84C] transition-colors">
                  Sponsor a Child
                </Link>
              </li>
              <li>
                <a href={give.floodRelief} target="_blank" rel="noopener noreferrer" className="hover:text-[#C9A84C] transition-colors">
                  Emergency Flood Relief
                </a>
              </li>
              <li>
                <a href={give.maasaiBush} target="_blank" rel="noopener noreferrer" className="hover:text-[#C9A84C] transition-colors">
                  Maasai Bush Ministry
                </a>
              </li>
              <li>
                <a href={give.mcdcFeeding} target="_blank" rel="noopener noreferrer" className="hover:text-[#C9A84C] transition-colors">
                  MCDC Feeding Program
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4 */}
          <div>
            <h4 className="text-[#C9A84C] font-bold text-sm uppercase tracking-wider mb-4">
              Contact
            </h4>
            <div className="text-sm space-y-4 text-white/70">
              <div>
                <p className="font-semibold text-white">Bob &amp; Ruby Hoke, Founders</p>
                <p>13311 W. Serenade Cir</p>
                <p>Sun City West, AZ 85375</p>
                <p>
                  <a href={`tel:${phones.bob.tel}`} className="hover:text-[#C9A84C]">{phones.bob.label}</a> (Bob) ·{" "}
                  <a href={`tel:${phones.ruby.tel}`} className="hover:text-[#C9A84C]">{phones.ruby.label}</a> (Ruby)
                </p>
              </div>
              <div>
                <p className="font-semibold text-white">Lori Loomis, Office Administrator</p>
                <p>573 Goodale Road</p>
                <p>Jefferson, OH 44047</p>
                <p>
                  <a href={`tel:${phones.lori.tel}`} className="hover:text-[#C9A84C]">{phones.lori.label}</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col sm:flex-row items-center justify-between gap-3 py-6 text-xs uppercase tracking-[0.16em] text-white/50">
          <span>© {year} Mercy in Action International. All Rights Reserved.</span>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-[#C9A84C]">Privacy</Link>
            <Link href="/terms" className="hover:text-[#C9A84C]">Terms</Link>
            <Link href="/accessibility" className="hover:text-[#C9A84C]">Accessibility</Link>
          </div>
          <span>
            Website by{" "}
            <a
              href="https://adamloomis.online"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#C9A84C] transition-colors"
            >
              AdamLoomis.online
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
