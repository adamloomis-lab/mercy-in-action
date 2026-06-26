import { media } from "../lib/media";
import { give } from "../lib/config";
import { useSeo } from "../lib/seo";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import ImpactStats from "../components/ImpactStats";
import DonationCard from "../components/DonationCard";
import ImageGallery from "../components/ImageGallery";
import Scripture from "../components/Scripture";
import Brand from "../components/Brand";

const gallery = [
  { src: media.bomaMinistry, alt: "Boma ministry in the bush" },
  { src: media.bushLandscape, alt: "Maasai bush landscape" },
  { src: media.bushMinistry, alt: "Ministry in the bush" },
  { src: media.girlsSchool, alt: "Girls rescue school" },
  { src: media.girlsSchoolFood, alt: "Girls school food preparation" },
];

export default function KenyaMaasai() {
  useSeo({
    title: "Kenya — Maasai Bush | Mercy in Action International",
    description:
      "Planting churches, rescuing girls from early marriage and FGM, and bringing the Gospel to remote Maasai communities in Kenya's bush.",
    path: "/kenya-maasai",
    image: media.heroKenyaBush,
  });

  return (
    <>
      <PageHero
        image={media.heroKenyaBush}
        headline="Kenya — Maasai Bush"
        subheadline="Planting churches, rescuing girls, and bringing the Gospel to remote Maasai communities."
        ctaText="Support Bush Ministry"
        ctaHref={give.maasaiBush}
        ctaExternal
      />

      {/* Intro */}
      <section className="bg-white section-padding">
        <div className="container-x grid gap-10 lg:grid-cols-12 items-center">
          <Reveal className="lg:col-span-7">
            <hr className="gold-line" />
            <h2 className="text-3xl md:text-4xl font-bold">Maasai Bush Ministry</h2>
            <div className="mt-5 space-y-4 text-[#444] leading-relaxed">
              <p>
                Deep in the Kenyan bush, far from paved roads and modern infrastructure,
                the Maasai people live as they have for centuries — in bomas (traditional
                homesteads) scattered across vast, arid landscapes. Most have never heard
                the Gospel.
              </p>
              <p>
                <Brand>Mercy in Action</Brand>'s bush ministry partners with Firewind Ministries, and
                travels into these remote areas to plant churches, share the Gospel, and
                build relationships with Maasai communities.
              </p>
              <p>
                What began as a single church plant has grown into a network of bush
                congregations, each led by a trained Maasai pastor. <Brand>MIA</Brand> helps provide
                funding for pastoral training and Bibles for the Maasai churches and schools.
              </p>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-5" delay={120}>
            <figure>
              <img src={media.bobAndChurch} alt="Bob with a Maasai bush church congregation" className="rounded-lg w-full object-cover" />
              <figcaption className="mt-2 text-sm text-[#767676]">
                Bob with a Maasai bush church congregation
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <ImpactStats
        stats={[
          { number: 20000, suffix: "+", label: "Bibles Distributed" },
          { number: 50, suffix: "+", label: "Girls Rescued" },
          { number: 25, suffix: "+", label: "Years in the Bush" },
        ]}
      />

      {/* Girls' Rescue School */}
      <section className="bg-[#F7F5F2] section-padding">
        <div className="container-x grid gap-10 lg:grid-cols-12 items-center">
          <Reveal className="lg:col-span-5">
            <img src={media.girlsSchool} alt="The Maasai girls' rescue school" className="rounded-lg w-full object-cover" />
          </Reveal>
          <Reveal className="lg:col-span-7" delay={120}>
            <hr className="gold-line" />
            <h2 className="text-3xl md:text-4xl font-bold">Girls' Rescue School</h2>
            <div className="mt-5 space-y-4 text-[#444] leading-relaxed">
              <p>
                In Maasai culture, girls face the threat of early forced marriage and
                female genital mutilation (FGM). Many are pulled from school as young as
                10 or 11 to be married off for a bride price of cattle.
              </p>
              <p>
                <Brand>MIA</Brand> supports a girls' rescue school — built on the generous and
                compassionate legacy of Ruth Hoke — that provides a place of safety for
                girls fleeing these realities. Today, 50 girls in grades 4-6 are living
                here — protected, cared for, and given the chance to simply be children
                again. At the school, they receive education, housing, daily meals, and
                Christian discipleship, opening the door to a future that once felt
                impossible.
              </p>
              <p>
                What was once fear and uncertainty is being replaced with dignity,
                confidence, and hope. These girls are not only finding freedom — they are
                growing into young women who will one day help change the story for others
                in their communities.
              </p>
            </div>
            <div className="mt-7">
              <a href={give.maasaiGirls} target="_blank" rel="noopener noreferrer" className="btn-gold">
                Support the Girls' School
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Boma-to-Boma Evangelism */}
      <section className="bg-white section-padding">
        <div className="container-x grid gap-10 lg:grid-cols-12 items-center">
          <Reveal className="lg:col-span-7">
            <hr className="gold-line" />
            <h2 className="text-3xl md:text-4xl font-bold">Boma-to-Boma Evangelism</h2>
            <div className="mt-5 space-y-4 text-[#444] leading-relaxed">
              <p>
                The heart of the bush ministry is boma-to-boma evangelism. Team members
                and the Maasai pastors travel deep into the bush — sometimes on foot or by
                motorcycle over rough terrain — to visit Maasai homesteads.
              </p>
              <p>
                They share meals, pray with families, and share the Gospel in the Maa
                language. Over time, these relationships bear fruit as individuals and
                families come to faith in Christ. New believers are discipled and gathered
                into bush churches.
              </p>
              <p>
                This patient, relational approach is the only way to reach the Maasai — a
                proud, traditional people who are deeply suspicious of outsiders. Trust
                must be earned, and the Gospel must be lived before it is spoken.
              </p>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-5" delay={120}>
            <img src={media.bomaMinistry} alt="Boma-to-boma evangelism" className="rounded-lg w-full object-cover" />
          </Reveal>
        </div>
      </section>

      <Scripture
        quote="How beautiful on the mountains are the feet of those who bring good news, who proclaim peace, who bring good tidings, who proclaim salvation."
        ref="Isaiah 52:7 (NIV)"
      />

      {/* Gallery */}
      <section className="bg-[#F7F5F2] section-padding">
        <div className="container-x">
          <Reveal className="text-center max-w-2xl mx-auto mb-10">
            <hr className="gold-line center" />
            <h2 className="text-3xl md:text-4xl font-bold">Ministry in the Bush</h2>
          </Reveal>
          <ImageGallery images={gallery} />
        </div>
      </section>

      {/* Support */}
      <section className="bg-white section-padding">
        <div className="container-x">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <hr className="gold-line center" />
            <h2 className="text-3xl md:text-4xl font-bold">Support the Maasai Ministry</h2>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
            <DonationCard
              title="Bush Church Planting"
              description="Support the building and growth of churches in remote Maasai communities through pastoral training, Bibles, and ministry supplies."
              image={media.maasai1}
              donateLink={give.maasaiBush}
            />
            <DonationCard
              title="Girls' Rescue School"
              description="Help rescue girls from early marriage and FGM. Your gift provides education, housing, food, and a future."
              image={media.girlsSchool}
              donateLink={give.maasaiGirls}
            />
          </div>
        </div>
      </section>
    </>
  );
}
