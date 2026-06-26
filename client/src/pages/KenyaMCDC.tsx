import { Award, Wrench, HeartPulse } from "lucide-react";
import type { ReactNode } from "react";
import { media } from "../lib/media";
import { give } from "../lib/config";
import { useSeo } from "../lib/seo";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import ImpactStats from "../components/ImpactStats";
import DonationCard from "../components/DonationCard";
import ImageGallery from "../components/ImageGallery";
import Brand from "../components/Brand";

type Card = { img?: string; Icon?: typeof Award; title: string; text: ReactNode };

const imageCards: Card[] = [
  {
    img: media.children3,
    title: "Daily Feeding Program",
    text: "Over 900 children receive two hot nutritious meals every day. For many, these are their only reliable meals.",
  },
  {
    img: media.children4,
    title: "Education (Preschool–12th Grade)",
    text: "14 grade levels from Preschool 1 & 2 through 12th grade, with dedicated teachers giving children a path out of poverty.",
  },
  {
    img: media.dormitory1,
    title: "Orphanage & Dormitories",
    text: "Children who have lost parents find shelter, care, and a loving family environment at MCDC.",
  },
];

const iconCards: Card[] = [
  {
    Icon: Award,
    title: "University Scholarships",
    text: (
      <>
        <Brand>MIA</Brand> sponsors promising MCDC graduates through college and university,
        breaking the cycle of poverty.
      </>
    ),
  },
  {
    Icon: Wrench,
    title: "Vocational Training",
    text: "Older students receive practical skills training to prepare them for employment and self-sufficiency.",
  },
  {
    Icon: HeartPulse,
    title: "Medical Care",
    text: "Basic medical care and health education for children and families, addressing immediate and preventive needs.",
  },
];

const gallery = [
  { src: media.children1, alt: "Children at MCDC" },
  { src: media.children2, alt: "Students learning" },
  { src: media.children5, alt: "Children at play" },
  { src: media.children6, alt: "Classroom activities" },
  { src: media.campus1, alt: "MCDC campus" },
  { src: media.campus2, alt: "Campus grounds" },
  { src: media.mcdcStudents1, alt: "MCDC students" },
  { src: media.mcdcStudents2, alt: "Students at MCDC" },
];

export default function KenyaMCDC() {
  useSeo({
    title: "Kenya — MCDC & Orphanage | Mercy in Action International",
    description:
      "Mathare Child Development Centre feeds over 900 children daily, educates from preschool through grade 12, and houses orphans in one of Nairobi's largest slums.",
    path: "/kenya-mcdc",
    image: media.mcdc,
  });

  return (
    <>
      <PageHero
        image={media.mcdc}
        headline="Kenya — MCDC"
        subheadline="Mathare Child Development Centre & Orphanage — feeding, educating, and housing children in one of Africa's largest slums."
        ctaText="Support MCDC"
        ctaHref={give.mcdcFeeding}
        ctaExternal
      />

      {/* Intro */}
      <section className="bg-white section-padding">
        <div className="container-x grid gap-10 lg:grid-cols-12 items-center">
          <Reveal className="lg:col-span-7">
            <hr className="gold-line" />
            <h2 className="text-3xl md:text-4xl font-bold">
              Mathare Child Development Centre
            </h2>
            <div className="mt-5 space-y-4 text-[#444] leading-relaxed">
              <p>
                Mathare Valley is one of the oldest and largest slums in Nairobi, Kenya,
                home to over 500,000 people living in extreme poverty. In this
                environment, children face hunger, lack of education, disease, and
                exploitation daily.
              </p>
              <p>
                The Mathare Child Development Centre (MCDC) was established with the help
                of <Brand>Mercy in Action</Brand> to provide a safe haven for these children. What began
                as a small feeding program has grown into a comprehensive campus that
                includes a school, orphanage, dormitories, a feeding program, and
                vocational training.
              </p>
              <p>
                Under the tireless leadership of Mama Jane Nuthu, MCDC feeds over 900
                children daily, provides education from preschool through grade 12, and
                houses orphans who have nowhere else to go. Many MCDC graduates have gone
                on to college and university through <Brand>MIA</Brand>'s scholarship program.
              </p>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-5" delay={120}>
            <figure>
              <img src={media.mcdcBuilding} alt="The MCDC campus in Mathare Valley, Nairobi" className="rounded-lg w-full object-cover" />
              <figcaption className="mt-2 text-sm text-[#767676]">
                The MCDC campus in Mathare Valley, Nairobi
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <ImpactStats
        stats={[
          { number: 900, suffix: "+", label: "Children Fed Daily" },
          { number: 95, suffix: "+", label: "Orphans Housed" },
          { number: 14, label: "Grade Levels" },
          { number: 24, suffix: "+", label: "Years Serving" },
        ]}
      />

      {/* What MCDC Provides */}
      <section className="bg-[#242424] text-white section-padding">
        <div className="container-x">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <hr className="gold-line center" />
            <h2 className="text-3xl md:text-4xl font-bold">What MCDC Provides</h2>
            <p className="mt-4 text-white/70 leading-relaxed">
              A comprehensive approach to breaking the cycle of poverty through care,
              education, and opportunity.
            </p>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {imageCards.map((c, i) => (
              <Reveal key={c.title} delay={i * 80}>
                <div className="bg-[#1A1A1A] rounded-lg overflow-hidden h-full border border-white/10">
                  {c.img && <img src={c.img} alt={c.title} className="aspect-[4/3] w-full object-cover" />}
                  <div className="p-6">
                    <h3 className="text-xl font-bold">{c.title}</h3>
                    <p className="mt-2 text-white/70 leading-relaxed">{c.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="grid gap-6 md:grid-cols-3 mt-6">
            {iconCards.map((c, i) => (
              <Reveal key={c.title} delay={i * 80}>
                <div className="bg-[#1A1A1A] rounded-lg p-7 h-full border border-white/10">
                  <div className="w-12 h-12 rounded-full bg-[#C9A84C]/15 flex items-center justify-center text-[#C9A84C]">
                    {c.Icon && <c.Icon size={24} />}
                  </div>
                  <h3 className="mt-4 text-xl font-bold">{c.title}</h3>
                  <p className="mt-2 text-white/70 leading-relaxed">{c.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Life at MCDC */}
      <section className="bg-white section-padding">
        <div className="container-x">
          <Reveal className="text-center max-w-2xl mx-auto mb-10">
            <hr className="gold-line center" />
            <h2 className="text-3xl md:text-4xl font-bold">Life at MCDC</h2>
          </Reveal>
          <ImageGallery images={gallery} />
        </div>
      </section>

      {/* Breaking the Cycle */}
      <section className="bg-[#F7F5F2] section-padding">
        <div className="container-x grid gap-10 lg:grid-cols-12 items-center">
          <Reveal className="lg:col-span-5">
            <img src={media.universityScholarship} alt="MCDC university scholarship recipients" className="rounded-lg w-full object-cover" />
          </Reveal>
          <Reveal className="lg:col-span-7" delay={120}>
            <hr className="gold-line" />
            <h2 className="text-3xl md:text-4xl font-bold">
              Breaking the Cycle Through Education
            </h2>
            <div className="mt-5 space-y-4 text-[#444] leading-relaxed">
              <p>
                <Brand>MIA</Brand>'s scholarship program has sent dozens of MCDC graduates to vocational
                schools and university. These young men and women are the first in their
                families to receive higher education — and they are transforming their
                communities as a result.
              </p>
              <p>
                Sponsoring a child's education is one of the most powerful ways to break
                the cycle of poverty. For as little as $25/month, you can provide a child
                with school fees, uniforms, books, and meals.
              </p>
            </div>
            <div className="mt-7 flex flex-wrap gap-4">
              <a href={give.sponsorElementary} target="_blank" rel="noopener noreferrer" className="btn-gold">
                Sponsor Elementary ($25/mo)
              </a>
              <a href={give.sponsorHighSchool} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                Sponsor High School ($35/mo)
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Support MCDC */}
      <section className="bg-white section-padding">
        <div className="container-x">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <hr className="gold-line center" />
            <h2 className="text-3xl md:text-4xl font-bold">Support MCDC</h2>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
            <DonationCard
              title="MCDC Feeding Program"
              description="Feed two hot meals to over 900 children daily in Mathare Valley. For many, these are their only reliable meals."
              image={media.children3}
              donateLink={give.mcdcFeeding}
            />
            <DonationCard
              title="MCDC Dormitory Fund"
              description="Help rebuild and maintain the dormitories that house orphans who have no other home."
              image={media.dormitory1}
              donateLink={give.mcdcDorm}
            />
          </div>
        </div>
      </section>
    </>
  );
}
