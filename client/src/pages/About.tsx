import { Link } from "wouter";
import { media } from "../lib/media";
import { give } from "../lib/config";
import { useSeo } from "../lib/seo";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import Brand from "../components/Brand";

const beliefs = [
  {
    n: "1",
    title: "Faith-Driven",
    text: "Everything we do flows from our faith in Jesus Christ. We believe the Gospel is the ultimate answer to poverty, injustice, and hopelessness.",
  },
  {
    n: "2",
    title: "Radical Stewardship",
    text: "With only 2–3% overhead, we ensure that virtually every dollar reaches the field. 100% of our board members volunteer their time.",
  },
  {
    n: "3",
    title: "Local Leadership",
    text: "We invest in local leaders like Mama Jane Nuthu, Pastors Sasha and Sara Vijakic, and the Mehmood family — empowering communities to sustain their own transformation.",
  },
];

export default function About() {
  useSeo({
    title: "About Us | Mercy in Action International",
    description:
      "The story of Mercy in Action International — a 501(c)3 Christian nonprofit founded in 2001 by Bob and Ruby Hoke, serving the lost and forgotten across Kenya, Serbia, and Pakistan.",
    path: "/about",
    image: media.heroAbout,
  });

  return (
    <>
      <PageHero
        image={media.heroAbout}
        headline="About Us"
        subheadline={
          <>
            The story of <Brand>Mercy in Action International</Brand> — from a calling to a movement.
          </>
        }
      />

      {/* Our Story */}
      <section className="bg-white section-padding">
        <div className="container-x grid gap-10 lg:grid-cols-12 items-center">
          <Reveal className="lg:col-span-7 order-2 lg:order-1">
            <hr className="gold-line" />
            <h2 className="text-3xl md:text-4xl font-bold">Our Story</h2>
            <div className="mt-5 space-y-4 text-[#444] leading-relaxed">
              <p>
                <Brand>Mercy in Action International</Brand> exists to share the love of Jesus in both
                word and action — reaching people in places where hope is scarce and the
                need is great.
              </p>
              <p>
                Since 2001, we've had the privilege of serving children and families in
                some of the most vulnerable communities in East Africa and beyond. From
                feeding hungry street children in Nairobi, Kenya, to providing safe homes
                for orphans, to placing Bibles into the hands of pastors in remote villages,
                every effort is rooted in one mission: to see lives transformed by the Gospel.
              </p>
              <p>
                What makes this work possible is a deep commitment to stewardship. Our
                board and team serve on a volunteer basis and cover their own travel
                expenses, allowing nearly every dollar given to go directly to the field
                — where it matters most.
              </p>
              <p>
                We believe that meeting practical needs opens the door for lasting
                change. Through food, education, medical care, church planting, and the
                distribution of God's Word, we are seeing lives restored, communities
                strengthened, and hope take root.
              </p>
              <p>
                <Brand>Mercy in Action International</Brand> is an IRS-approved 501(c)(3) nonprofit
                organization.
              </p>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-5 order-1 lg:order-2" delay={120}>
            <figure>
              <img
                src={media.bobRubyMamaJane}
                alt="Bob and Ruby Hoke, Founders & CEO, with Mama Jane Nuthu"
                className="rounded-lg w-full object-cover"
              />
              <figcaption className="mt-2 text-sm text-[#767676]">
                Bob and Ruby Hoke, Founders &amp; CEO, with Mama Jane Nuthu
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* What We Believe */}
      <section className="bg-[#F7F5F2] section-padding">
        <div className="container-x">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <hr className="gold-line center" />
            <h2 className="text-3xl md:text-4xl font-bold">What We Believe</h2>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {beliefs.map((b, i) => (
              <Reveal key={b.n} delay={i * 80}>
                <div className="bg-white rounded-lg p-8 h-full border border-[#E5E2DD]">
                  <div className="text-[#C9A84C] text-4xl font-bold font-heading">
                    {b.n}
                  </div>
                  <h3 className="mt-3 text-xl font-bold">{b.title}</h3>
                  <p className="mt-3 text-[#555] leading-relaxed">{b.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Our Board */}
      <section className="bg-white section-padding">
        <div className="container-x grid gap-10 lg:grid-cols-12 items-center">
          <Reveal className="lg:col-span-6">
            <img src={media.board} alt="MIA board of directors" className="rounded-lg w-full object-cover" />
          </Reveal>
          <Reveal className="lg:col-span-6" delay={120}>
            <hr className="gold-line" />
            <h2 className="text-3xl md:text-4xl font-bold">Our Board</h2>
            <div className="mt-5 space-y-4 text-[#444] leading-relaxed">
              <p>
                <Brand>Mercy in Action International</Brand> is governed by a dedicated board of
                directors who donate 100% of their time. Every board member is a
                committed follower of Jesus who shares the vision of serving the lost and
                forgotten.
              </p>
              <p>
                The board provides strategic oversight, financial accountability, and
                spiritual guidance to ensure that <Brand>MIA</Brand> remains faithful to its mission and
                responsible with every dollar entrusted to us.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-[#F7F5F2] section-padding">
        <div className="container-x">
          <Reveal className="text-center max-w-2xl mx-auto mb-10">
            <hr className="gold-line center" />
            <h2 className="text-3xl md:text-4xl font-bold">Our Latest Newsletter</h2>
            <p className="mt-4 text-[#444] leading-relaxed">
              Read stories from the field, updates on the children at MCDC, and how
              God is moving through <Brand>Mercy in Action International</Brand> this
              season. Click any page to open the full newsletter as a PDF.
            </p>
          </Reveal>

          <div className="grid gap-6 grid-cols-2 lg:grid-cols-4 max-w-5xl mx-auto">
            {[
              { src: media.newsletterPg1, label: "Page 1" },
              { src: media.newsletterPg2, label: "Page 2" },
              { src: media.newsletterPg3, label: "Page 3" },
              { src: media.newsletterPg4, label: "Page 4" },
            ].map((p, i) => (
              <Reveal key={p.label} delay={i * 70}>
                <a
                  href={media.newsletterPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open the newsletter PDF (${p.label})`}
                  className="group block overflow-hidden rounded-lg border border-[#E5E2DD] bg-white shadow-sm transition-shadow hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C9A84C]"
                >
                  <img
                    src={p.src}
                    alt={`Mercy in Action International newsletter, Summer 2026, ${p.label}`}
                    loading="lazy"
                    className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <div className="py-2 text-center text-xs uppercase tracking-[0.14em] text-[#767676]">
                    {p.label}
                  </div>
                </a>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <a
              href={media.newsletterPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold"
            >
              Download the Full Newsletter (PDF)
            </a>
          </div>
        </div>
      </section>

      {/* Join the Mission */}
      <section className="bg-[#1A1A1A] text-white section-padding">
        <div className="container-x max-w-3xl text-center">
          <Reveal>
            <hr className="gold-line center" />
            <h2 className="text-3xl md:text-4xl font-bold">Join the Mission</h2>
            <p className="mt-4 text-white/80 leading-relaxed">
              Whether through prayer, giving, or partnership — you can be part of the
              story God is writing through <Brand>Mercy in Action</Brand>.
            </p>
            <div className="mt-7 flex flex-wrap gap-4 justify-center">
              <a href={give.general} target="_blank" rel="noopener noreferrer" className="btn-gold">
                Give Today
              </a>
              <Link href="/contact" className="btn-outline-white">
                Get in Touch
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
