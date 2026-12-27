import { Link } from "wouter";
import type { ReactNode } from "react";
import { HandHeart, Users, Receipt } from "lucide-react";
import { media } from "../lib/media";
import { give } from "../lib/config";
import { useSeo } from "../lib/seo";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import DonationCard from "../components/DonationCard";
import Brand from "../components/Brand";

const why: { Icon: typeof HandHeart; title: string; text: ReactNode }[] = [
  {
    Icon: HandHeart,
    title: "Direct Impact",
    text: "With only 2–3% overhead, virtually every dollar you give reaches the children and communities we serve.",
  },
  {
    Icon: Users,
    title: "Volunteer Board",
    text: "100% of our board members donate their time. No one profits from your generosity — it all goes to the mission.",
  },
  {
    Icon: Receipt,
    title: "Tax Deductible",
    text: (
      <>
        <Brand>MIA</Brand> is a registered 501(c)3 nonprofit. All donations are tax-deductible
        to the fullest extent of the law.
      </>
    ),
  },
];

const sponsorTiers = [
  {
    title: "Elementary Sponsorship",
    price: "$25/month",
    image: media.children2,
    text: "Covers school fees, meals, uniforms, and supplies for one elementary-age child at MCDC.",
    link: "/sponsor-a-child",
  },
  {
    title: "High School Sponsorship",
    price: "$35/month",
    image: media.universityScholarship,
    text: "Covers school fees, meals, uniforms and supplies for one junior high or high school student at MCDC.",
    link: "/sponsor-a-child",
  },
  {
    title: "Full Dorm Sponsorship",
    price: "$50/month",
    image: media.dormitory1,
    text: "Covers full dormitory housing, meals, education, and care for one orphan living at the MCDC campus.",
    link: give.sponsorFullDorm,
  },
];

const ministries = [
  {
    title: "MCDC Feeding Program",
    image: media.children3,
    text: "Feed two hot meals to over 900 children daily in Mathare Valley. For many, these are their only reliable meals.",
    link: give.mcdcFeeding,
  },
  {
    title: "MCDC Dormitory Fund",
    image: media.dormitory2,
    text: "Support the dormitories that house orphans who have no other home.",
    link: give.mcdcDorm,
  },
  {
    title: "Maasai Bush Ministry",
    image: media.bomaMinistry,
    text: "Your generous donation helps to build remote bush churches, Bibles, bicycles, motorcycles and other items that Maasai pastors and congregations might urgently need.",
    link: give.maasaiBush,
  },
  {
    title: "Girls' Rescue School",
    image: media.girlsSchool,
    text: "Help rescue Maasai girls from early marriage and FGM. Provide education and a future.",
    link: give.maasaiGirls,
  },
  {
    title: "Serbia Ministry",
    image: media.serbiaChurch,
    text: "Support church planting and pastoral training in post-communist Serbia.",
    link: give.serbia,
  },
  {
    title: "Pakistan Ministry",
    image: media.pakistan,
    text: "Support the evangelistic and humanitarian ministry in Pakistan.",
    link: give.pakistan,
  },
];

export default function Give() {
  useSeo({
    title: "Give | Mercy in Action International",
    description:
      "100% of board members donate their time. Overhead is just 2–3%. Give a general donation, sponsor a child, or support a specific ministry — your gift goes directly to those who need it most.",
    path: "/give",
    image: media.heroGive,
  });

  return (
    <>
      <PageHero
        image={media.heroGive}
        headline="Give"
        subheadline="100% of board members donate their time. Overhead is just 2–3%. Your gift goes directly to those who need it most."
        ctaText="Give Now"
        ctaHref={give.general}
        ctaExternal
      />

      {/* Why Give */}
      <section className="bg-white section-padding">
        <div className="container-x">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <hr className="gold-line center" />
            <h2 className="text-3xl md:text-4xl font-bold">Why Give to <Brand>MIA</Brand>?</h2>
            <p className="mt-4 text-[#555] leading-relaxed">
              Your generosity does more than meet needs—it changes lives for eternity.
              Through <Brand>Mercy in Action</Brand>, people of all ages are fed, educated, and
              introduced to the love of Christ in places where hope is often hard to find.
            </p>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {why.map((w, i) => (
              <Reveal key={w.title} delay={i * 80}>
                <div className="text-center px-6">
                  <div className="mx-auto w-14 h-14 rounded-full bg-[#C9A84C]/15 flex items-center justify-center text-[#C9A84C]">
                    <w.Icon size={28} />
                  </div>
                  <h3 className="mt-4 text-xl font-bold">{w.title}</h3>
                  <p className="mt-2 text-[#555] leading-relaxed">{w.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* General Donation */}
      <section className="bg-[#1A1A1A] text-white section-padding">
        <div className="container-x max-w-3xl text-center">
          <Reveal>
            <hr className="gold-line center" />
            <h2 className="text-3xl md:text-4xl font-bold">General Donation</h2>
            <p className="mt-4 text-white/80 leading-relaxed">
              A general donation allows <Brand>MIA</Brand> to direct funds where they are needed most —
              whether that's feeding children, supporting a pastor, training local leaders,
              or covering operational costs.
            </p>
            <div className="mt-7">
              <a href={give.general} target="_blank" rel="noopener noreferrer" className="btn-gold">
                Give a General Donation
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Sponsor a Child */}
      <section className="bg-[#F7F5F2] section-padding">
        <div className="container-x">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <hr className="gold-line center" />
            <h2 className="text-3xl md:text-4xl font-bold">Sponsor a Child</h2>
            <p className="mt-4 text-[#444] leading-relaxed">
              Monthly sponsorship provides a child with education, meals, uniforms, books,
              and a safe environment. You can change a life for as little as $25 per month.
            </p>
            <div className="mt-6">
              <Link href="/sponsor-a-child" className="btn-gold">
                View Children Waiting for Sponsors
              </Link>
            </div>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {sponsorTiers.map((t, i) => (
              <Reveal key={t.title} delay={i * 80}>
                <div className="bg-white rounded-lg overflow-hidden h-full flex flex-col border border-[#E5E2DD]">
                  <img src={t.image} alt={t.title} className="aspect-[4/3] w-full object-cover" />
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-lg font-bold">{t.title}</h3>
                    <p className="text-[#C9A84C] font-bold mt-1">{t.price}</p>
                    <p className="mt-2 text-[#555] leading-relaxed flex-1">{t.text}</p>
                    <a href={t.link} {...(t.link.startsWith("/") ? {} : { target: "_blank", rel: "noopener noreferrer" })} className="btn-gold mt-5 self-start">
                      Sponsor Now
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Specific Ministry */}
      <section className="bg-white section-padding">
        <div className="container-x">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <hr className="gold-line center" />
            <h2 className="text-3xl md:text-4xl font-bold">Give to a Specific Ministry</h2>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {ministries.map((m) => (
              <DonationCard
                key={m.title}
                title={m.title}
                description={m.text}
                image={m.image}
                donateLink={m.link}
                buttonLabel={m.label}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Other Ways to Give */}
      <section className="bg-[#F7F5F2] section-padding">
        <div className="container-x max-w-3xl">
          <Reveal>
            <hr className="gold-line" />
            <h2 className="text-3xl md:text-4xl font-bold">Other Ways to Give</h2>
          </Reveal>
          <div className="mt-8 space-y-7">
            <div>
              <h3 className="text-lg font-bold">Give by Check</h3>
              <p className="mt-1 text-[#444] leading-relaxed">
                Make checks payable to "<Brand>Mercy in Action International</Brand>" and mail to:
              </p>
              <div className="mt-3 bg-white border border-[#E5E2DD] rounded-lg p-5 text-[#444]">
                <Brand>Mercy in Action International</Brand>
                <br />
                573 Goodale Rd.
                <br />
                Jefferson, OH 44047
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold">Donate Stock</h3>
              <p className="mt-1 text-[#444] leading-relaxed">
                Give stock that has grown in value and make taxes evaporate. You can secure
                a charitable deduction for the current value, eliminate capital gains tax,
                and help more children. Some use this option to diversify their stock
                portfolio and adjust their cost basis.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold">Donate a Life Insurance Policy</h3>
              <p className="mt-1 text-[#444] leading-relaxed">
                Consider donating an "unneeded" life insurance policy to help make fullness
                of life possible for communities in need. Perhaps you own a policy
                originally purchased to protect your child who is now a financially
                independent adult. Simply make <Brand>Mercy in Action International</Brand> both owner and
                beneficiary of your paid-up policy to receive a charitable deduction and
                make a significant gift.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold">Donate With Your Bank's Bill Paying Service</h3>
              <p className="mt-1 text-[#444] leading-relaxed">
                Automatic debits can be sent from your checking account. Set up a recurring
                or one-time payment through your bank's online bill pay directed to <Brand>Mercy in
                Action International</Brand>.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold">Pray for Us</h3>
              <p className="mt-1 text-[#444] leading-relaxed">
                Prayer is the foundation of everything we do. Please pray for the children
                at MCDC, the Maasai bush churches, our partners in Serbia and Pakistan, and
                the Hoke family.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold">Contact Us</h3>
              <p className="mt-1 text-[#444] leading-relaxed">
                Have questions about giving or want to discuss a partnership?{" "}
                <Link href="/contact" className="text-[#C9A84C] underline font-semibold">
                  Get in touch
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
