import { Link } from "wouter";
import { ChevronDown } from "lucide-react";
import { media } from "../lib/media";
import { give } from "../lib/config";
import { useSeo } from "../lib/seo";
import Reveal from "../components/Reveal";
import ImpactStats from "../components/ImpactStats";
import Scripture from "../components/Scripture";

const serveCards = [
  {
    img: media.mcdc,
    eyebrow: "Kenya — Nairobi Slums",
    title: "MCDC & Orphanage",
    href: "/kenya-mcdc",
    text: "Feeding over 900 children daily and housing 80+ orphans in Mathare Valley — one of Africa's largest slums.",
  },
  {
    img: media.bomaMinistry,
    eyebrow: "Kenya — Maasai Bush",
    title: "Maasai Bush Ministry",
    href: "/kenya-maasai",
    text: "Planting churches, supporting a girls' rescue school, and bringing the Gospel to remote Maasai communities.",
  },
  {
    img: media.serbiaChurch,
    eyebrow: "Serbia",
    title: "Serbia Outreach",
    href: "/global-outreach",
    text: "Supporting church planting and pastoral training in post-communist Serbia.",
  },
  {
    img: media.pakistan,
    eyebrow: "Pakistan",
    title: "Pakistan Outreach",
    href: "/global-outreach",
    text: "Supporting the Mehmood family's evangelistic ministry reaching communities with the Gospel.",
  },
];

export default function Home() {
  useSeo({
    title:
      "Mercy in Action International | Serving Children & Communities in Kenya, Serbia & Pakistan",
    description:
      "Mercy in Action International is a Christian nonprofit feeding, educating, and housing orphans in Nairobi's slums, planting churches in Kenya's Maasai bush, and serving communities in Serbia and Pakistan since 2001.",
    path: "/",
  });

  return (
    <>
      {/* Hero */}
      <section className="relative h-[100svh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <video
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster={media.heroPoster}
        >
          <source src={media.heroVideo} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/70" />
        <div className="container-x relative z-10 text-center text-white">
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Mercy in Action
            <br />
            <span className="text-[#C9A84C]">International</span>
          </h1>
          <p className="mt-5 text-lg md:text-2xl text-white/90">
            Serving the lost and forgotten since 2001.
          </p>
          <div className="mt-8 flex flex-wrap gap-4 justify-center">
            <a href={give.general} target="_blank" rel="noopener noreferrer" className="btn-gold">
              Give Today
            </a>
            <Link href="/about" className="btn-outline-white">
              Our Story
            </Link>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/80 animate-bounce-down">
          <ChevronDown size={32} />
        </div>
      </section>

      {/* Our Mission */}
      <section className="bg-[#F7F5F2] section-padding">
        <div className="container-x max-w-3xl text-center">
          <Reveal>
            <hr className="gold-line center" />
            <h2 className="text-3xl md:text-4xl font-bold">Our Mission</h2>
            <p className="mt-5 text-lg text-[#444] leading-relaxed">
              Mercy in Action International is a 501(c)3 Christian humanitarian
              organization founded in 2001 by Bob and Ruby Hoke. We feed, educate, and
              house orphans in Nairobi's Mathare Valley slums, plant churches among the
              Maasai in Kenya's remote bush, and extend God's love to communities in
              Serbia and Pakistan. Every day, over 900 children receive meals, 80+
              orphans have a safe home, and pastors are trained and equipped to reach
              their communities with the Gospel.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Stats */}
      <ImpactStats
        stats={[
          { number: 900, suffix: "+", label: "Children Fed Daily" },
          { number: 80, suffix: "+", label: "Orphans Housed" },
          { number: 14, label: "Grade Levels" },
          { number: 2, suffix: "%", label: "Overhead Costs" },
        ]}
      />

      {/* Where We Serve */}
      <section className="bg-white section-padding">
        <div className="container-x">
          <Reveal className="max-w-3xl mx-auto text-center mb-12">
            <hr className="gold-line center" />
            <h2 className="text-3xl md:text-4xl font-bold">Where We Serve</h2>
            <p className="mt-4 text-[#555] leading-relaxed">
              From the slums of Nairobi to the Maasai bush, from Serbia to Pakistan —
              every dollar, every prayer, every act of mercy reaches those who need it
              most.
            </p>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {serveCards.map((c, i) => (
              <Reveal key={c.title} delay={i * 80}>
                <Link
                  href={c.href}
                  className="group block relative h-80 rounded-lg overflow-hidden"
                >
                  <img
                    src={c.img}
                    alt={c.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                  <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                    <span className="text-xs uppercase tracking-wider text-[#C9A84C]">
                      {c.eyebrow}
                    </span>
                    <h3 className="text-xl font-bold mt-1">{c.title}</h3>
                    <p className="text-sm text-white/80 mt-2">{c.text}</p>
                    <span className="mt-3 text-sm font-semibold text-[#C9A84C]">
                      Learn More →
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Scripture
        quote="Pure and undefiled religion before God and the Father is this: to visit orphans and widows in their trouble, and to keep oneself unspotted from the world."
        ref="James 1:27 (NKJV)"
      />

      {/* Emergency strip */}
      <section className="bg-[#C0392B] text-white section-padding">
        <div className="container-x max-w-3xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold">
            Emergency: Flood Damage at MCDC
          </h2>
          <p className="mt-4 text-white/90 leading-relaxed">
            Recent flooding has destroyed the boys' dormitory and campus wall,
            displacing over 40 boys. We urgently need funds to rebuild and restore
            safety for these children. Every dollar goes directly to reconstruction.
          </p>
          <a
            href={give.floodRelief}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center mt-6 bg-white text-[#C0392B] font-semibold uppercase tracking-wider text-sm rounded-md px-8 py-3.5 hover:bg-white/90 transition-colors"
          >
            Donate to Flood Relief
          </a>
        </div>
      </section>

      {/* Partner With Us */}
      <section className="bg-[#F7F5F2] section-padding">
        <div className="container-x max-w-3xl text-center">
          <Reveal>
            <hr className="gold-line center" />
            <h2 className="text-3xl md:text-4xl font-bold">Partner With Us</h2>
            <p className="mt-4 text-[#444] leading-relaxed">
              100% of our board members donate their time. Our overhead is just 2–3%.
              When you give to Mercy in Action, your donation goes directly to the
              people who need it most. Sponsor a child, fund a ministry, or give a
              one-time gift.
            </p>
            <div className="mt-7 flex flex-wrap gap-4 justify-center">
              <Link href="/give" className="btn-gold">
                Ways to Give
              </Link>
              <Link href="/contact" className="btn-secondary">
                Contact Us
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
