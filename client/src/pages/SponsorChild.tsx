import { useEffect, useState } from "react";
import { Link } from "wouter";
import { Heart, Search, CalendarHeart, Sparkles } from "lucide-react";
import { media } from "../lib/media";
import { give } from "../lib/config";
import { useSeo } from "../lib/seo";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import SponsorDialog from "../components/SponsorDialog";
import { fetchTaken } from "../lib/sponsor";

type Child = {
  name: string;
  id: string;
  grade: string;
  photo: string;
  bio: string;
  tier: "elementary" | "secondary";
  sponsored?: boolean;
};

const elementaryAll: Child[] = [
  {
    name: "Abigael",
    id: "#1788",
    grade: "Preschool",
    photo: media.childAbigael,
    bio: "Abigael is just beginning her journey, but even at her young age, she faces hunger and hardship that no child should have to endure. Will you help give her a strong start?",
    tier: "elementary",
  },
  {
    name: "Pharell",
    id: "#982",
    grade: "",
    photo: media.childPharell,
    bio: "Pharell is waiting for a sponsor. Your monthly gift would help provide daily meals, school supplies and a safe place to learn. Will you stand with him?",
    tier: "elementary",
  },
  {
    name: "Keirot",
    id: "#1787",
    grade: "Preschool",
    photo: media.childKeirot,
    bio: "Keirot is small and vulnerable, living in conditions where food and safety are uncertain, but a sponsor could change everything. Will you be the one to care for her?",
    tier: "elementary",
  },
  {
    name: "Wesley",
    id: "#1749",
    grade: "Grade 3",
    photo: media.childWesley,
    bio: "Wesley is in Grade 3 and waiting for a sponsor. Your monthly gift would help provide daily meals, school supplies and a safe place to learn. Will you help Wesley keep going?",
    tier: "elementary",
  },
];

const secondaryAll: Child[] = [
  {
    name: "Jackline",
    id: "#1427",
    grade: "Grade 7",
    photo: media.childJackline,
    bio: "Jackline is working hard to stay in school, but without support, the pressures of life in the slums could force her to drop out before finishing. Would you help her keep going?",
    tier: "secondary",
  },
  {
    name: "Blessing",
    id: "#1690",
    grade: "Grade 7",
    photo: media.childBlessing,
    bio: "Blessing dreams of continuing her education, but daily struggles with hunger and poverty make it hard to keep that dream alive. Could you be the one who stands with her?",
    tier: "secondary",
  },
  {
    name: "Daniel",
    id: "#1686",
    grade: "Grade 7",
    photo: media.childDaniel,
    bio: "Daniel is determined to learn, but growing up in the slums means every day is a fight just to stay in school. Will you help give him that chance?",
    tier: "secondary",
  },
  {
    name: "Jayden",
    id: "#1685",
    grade: "Grade 7",
    photo: media.childJayden,
    bio: "Jayden wants an education and a future, but without a sponsor, the challenges around him could easily pull him away from both. Would you step in for him?",
    tier: "secondary",
  },
];

const steps = [
  {
    Icon: Search,
    title: "Choose a Child",
    text: "Browse the children below and select one who speaks to your heart.",
  },
  {
    Icon: CalendarHeart,
    title: "Give Monthly",
    text: "Elementary students are $25/month. Junior high and high school students are $35/month.",
  },
  {
    Icon: Sparkles,
    title: "Change a Life",
    text: "Your gift provides daily meals, education, and the love of Christ to a child in need.",
  },
];

function ChildCard({ child, onSponsor }: { child: Child; onSponsor: (c: Child) => void }) {
  const price = child.tier === "elementary" ? "$25" : "$35";
  return (
    <div
      className={`bg-white rounded-lg overflow-hidden flex flex-col border border-[#E5E2DD] ${
        child.sponsored ? "opacity-60" : ""
      }`}
    >
      <div className="relative aspect-[3/4] overflow-hidden">
        <img src={child.photo} alt={child.name} className="w-full h-full object-cover" />
        {child.sponsored && (
          <span className="absolute top-3 right-3 bg-[#C9A84C] text-[#1a1a1a] text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
            Sponsored
          </span>
        )}
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-4">
          <h3 className="text-white text-xl font-bold">{child.name}</h3>
        </div>
      </div>
      <div className="p-5 flex flex-col flex-1">
        <p className="text-sm text-[#767676]">
          {[child.id, child.grade].filter(Boolean).join(" · ")}
        </p>
        <p className="mt-2 text-sm text-[#555] leading-relaxed flex-1">{child.bio}</p>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <span className="text-[#1a1a1a] font-bold">
            {price}
            <span className="text-[#767676] text-sm font-normal">/month</span>
          </span>
          {child.sponsored ? (
            <span className="italic text-[#C9A84C]">Thank you!</span>
          ) : (
            <button type="button" onClick={() => onSponsor(child)} className="btn-gold !px-4 !py-2" aria-label={`Sponsor ${child.name}`}>
              <Heart size={16} className="shrink-0" /> Sponsor
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function SponsorChild() {
  useSeo({
    title: "Sponsor a Child | Mercy in Action International",
    description:
      "Change a child's life with a monthly gift. Your sponsorship provides food, education, and hope to children at MCDC in Nairobi's Mathare Valley.",
    path: "/sponsor-a-child",
    image: media.heroGive,
  });

  // The office's books know who already has a sponsor, or is being sponsored
  // right now by someone else. If they can't be reached, the list shows as written.
  const [taken, setTaken] = useState<string[]>([]);
  const [choosing, setChoosing] = useState<Child | null>(null);
  const refresh = () => void fetchTaken([...elementaryAll, ...secondaryAll].map((c) => c.id)).then((t) => t && setTaken(t));
  useEffect(refresh, []);
  const mark = (c: Child) => (taken.includes(c.id) ? { ...c, sponsored: true } : c);
  const elementary = elementaryAll.map(mark);
  const secondary = secondaryAll.map(mark);
  const elemOpen = elementary.filter((c) => !c.sponsored).length;
  const secOpen = secondary.filter((c) => !c.sponsored).length;

  return (
    <>
      <PageHero
        image={media.heroGive}
        headline="Sponsor a Child"
        subheadline="Change a child's life with a monthly gift. Your sponsorship provides food, education, and hope."
        ctaText="Learn How It Works"
        ctaHref="#how-it-works"
      />

      {/* How it works */}
      <section id="how-it-works" className="bg-white section-padding scroll-mt-32">
        <div className="container-x">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <hr className="gold-line center" />
            <h2 className="text-3xl md:text-4xl font-bold">How Sponsorship Works</h2>
            <p className="mt-4 text-[#555] leading-relaxed">
              When you sponsor a child at MCDC, your monthly gift goes directly to
              providing that child with daily meals, quality education, school supplies,
              and a safe environment. 100% of your sponsorship reaches the field.
            </p>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 80}>
                <div className="text-center px-6">
                  <div className="mx-auto w-14 h-14 rounded-full bg-[#C9A84C]/15 flex items-center justify-center text-[#C9A84C]">
                    <s.Icon size={28} />
                  </div>
                  <h3 className="mt-4 text-xl font-bold">{s.title}</h3>
                  <p className="mt-2 text-[#555] leading-relaxed">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Elementary */}
      <section className="bg-[#F7F5F2] section-padding">
        <div className="container-x">
          <Reveal className="text-center max-w-2xl mx-auto mb-10">
            <hr className="gold-line center" />
            <h2 className="text-3xl md:text-4xl font-bold">Elementary Students</h2>
            <p className="mt-2 text-[#767676]">Preschool through Grade 6</p>
            <p className="mt-1 text-[#C9A84C] text-2xl font-bold">$25/month</p>
            <p className="mt-2 text-[#555]">{elemOpen} children waiting for a sponsor</p>
          </Reveal>
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {elementary.map((c) => (
              <ChildCard key={c.id} child={c} onSponsor={setChoosing} />
            ))}
          </div>
        </div>
      </section>

      {/* Secondary */}
      <section className="bg-white section-padding">
        <div className="container-x">
          <Reveal className="text-center max-w-2xl mx-auto mb-10">
            <hr className="gold-line center" />
            <h2 className="text-3xl md:text-4xl font-bold">Junior High &amp; High School</h2>
            <p className="mt-2 text-[#767676]">Grade 7 through Grade 12</p>
            <p className="mt-1 text-[#C9A84C] text-2xl font-bold">$35/month</p>
            <p className="mt-2 text-[#555]">{secOpen} students waiting for a sponsor</p>
          </Reveal>
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {secondary.map((c) => (
              <ChildCard key={c.id} child={c} onSponsor={setChoosing} />
            ))}
          </div>
        </div>
      </section>

      {/* Full Dorm */}
      <section className="bg-[#1A1A1A] text-white section-padding">
        <div className="container-x max-w-3xl text-center">
          <Reveal>
            <hr className="gold-line center" />
            <h2 className="text-3xl md:text-4xl font-bold">Full Dorm Sponsorship</h2>
            <p className="mt-4 text-white/80 leading-relaxed">
              For $50/month, you can provide a child with full room and board in the MCDC
              dormitories — a safe home, daily meals, and education all in one.
            </p>
            <p className="mt-3 text-white/80 leading-relaxed">
              This is ideal for orphans and children who have no safe home to return to.
            </p>
            <div className="mt-7">
              <a href={give.sponsorFullDorm} target="_blank" rel="noopener noreferrer" className="btn-gold">
                Sponsor a Dorm Child — $50/mo
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Other Ways to Help */}
      <section className="bg-[#F7F5F2] section-padding">
        <div className="container-x max-w-3xl text-center">
          <Reveal>
            <hr className="gold-line center" />
            <h2 className="text-3xl md:text-4xl font-bold">Other Ways to Help</h2>
            <p className="mt-4 text-[#444] leading-relaxed">
              Not ready to sponsor a specific child? You can still make a difference with
              a one-time gift or by supporting one of our other ministries.
            </p>
            <div className="mt-7 flex flex-wrap gap-4 justify-center">
              <Link href="/give" className="btn-gold">
                View All Giving Options
              </Link>
              <Link href="/contact" className="btn-secondary">
                Contact Us
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {choosing && (
        <SponsorDialog
          child={choosing}
          price={choosing.tier === "elementary" ? "$25" : "$35"}
          link={choosing.tier === "elementary" ? give.sponsorElementary : give.sponsorHighSchool}
          onClose={() => setChoosing(null)}
          onTaken={refresh}
        />
      )}
    </>
  );
}
