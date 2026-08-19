import { media } from "../lib/media";
import { give } from "../lib/config";
import { useSeo } from "../lib/seo";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import DonationCard from "../components/DonationCard";
import ImageGallery from "../components/ImageGallery";
import Scripture from "../components/Scripture";
import Brand from "../components/Brand";

const serbiaGallery = [
  { src: media.serbiaChurch, alt: "Church in Serbia" },
  { src: media.serbiaCrowd, alt: "A growing congregation in Serbia" },
  { src: media.serbiaPastors, alt: "Serbian pastors" },
  { src: media.serbia1, alt: "Serbia ministry" },
  { src: media.serbia2, alt: "Serbia outreach" },
  { src: media.serbia, alt: "Ministry in Serbia" },
];

const pakistanGallery = [
  { src: media.pakistan, alt: "Pakistan outreach" },
  { src: media.pakistanOutreach1, alt: "Pakistan community" },
  { src: media.pakistanOutreach2, alt: "Pakistan ministry work" },
  { src: media.pakistanFamily, alt: "Pakistan family ministry" },
];

export default function GlobalOutreach() {
  useSeo({
    title: "Global Outreach — Serbia & Pakistan | Mercy in Action International",
    description:
      "Extending God's love beyond Kenya — supporting church planting in Serbia and the Mehmood family's evangelistic ministry in Pakistan.",
    path: "/global-outreach",
    image: media.serbiaChurch,
  });

  return (
    <>
      <PageHero
        image={media.serbiaChurch}
        headline="Global Outreach"
        subheadline="Extending God's love beyond Kenya — to Serbia and Pakistan."
      />

      {/* Serbia */}
      <section className="bg-white section-padding">
        <div className="container-x grid gap-10 lg:grid-cols-12 items-center">
          <Reveal className="lg:col-span-7">
            <hr className="gold-line" />
            <h2 className="text-3xl md:text-4xl font-bold">Serbia</h2>
            <p className="mt-5 text-[#444] leading-relaxed">
              <Brand>Mercy in Action</Brand> partners with local Serbian pastors, Sasha and Sara
              Vijakic, to support church planting, pastoral training, and community
              outreach. <Brand>MIA</Brand> provides financial support to these courageous leaders who are
              building the church in difficult soil. This is the only evangelical church
              in a city of over 110,000 people.
            </p>
            <div className="mt-7">
              <a href={give.serbia} target="_blank" rel="noopener noreferrer" className="btn-gold">
                Support Serbia Ministry
              </a>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-5" delay={120}>
            <figure>
              <video
                className="rounded-lg w-full aspect-video object-cover bg-black"
                src={media.serbiaVideo}
                poster={media.serbiaPoster}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                controls
                aria-label="Ministry in Serbia"
              />
              <figcaption className="mt-2 text-sm text-[#767676]">
                Ministry in Serbia — a growing congregation
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* Serbia photos */}
      <section className="bg-[#F7F5F2] section-padding">
        <div className="container-x">
          <Reveal className="text-center max-w-2xl mx-auto mb-10">
            <hr className="gold-line center" />
            <h2 className="text-3xl md:text-4xl font-bold">Serbia Ministry Photos</h2>
          </Reveal>
          <ImageGallery images={serbiaGallery} />
        </div>
      </section>

      {/* Pakistan */}
      <section className="bg-white section-padding">
        <div className="container-x grid gap-10 lg:grid-cols-12 items-center">
          <Reveal className="lg:col-span-5">
            <figure>
              <img src={media.mehmoods} alt="The Mehmood family — MIA's partners in Pakistan" className="rounded-lg w-full object-cover" />
              <figcaption className="mt-2 text-sm text-[#767676]">
                The Mehmood family — MIA's partners in Pakistan
              </figcaption>
            </figure>
          </Reveal>
          <Reveal className="lg:col-span-7" delay={120}>
            <hr className="gold-line" />
            <h2 className="text-3xl md:text-4xl font-bold">Pakistan</h2>
            <div className="mt-5 space-y-4 text-[#444] leading-relaxed">
              <p>
                Pakistan is one of the most challenging mission fields in the world.
                Christians make up less than 2% of the population and often face intense
                persecution. Sharing the Gospel openly can be dangerous—even
                life-threatening.
              </p>
              <p>
                <Brand>Mercy in Action</Brand> partners with Asher and Anita Mehmood, who are based in
                the United States, and work closely with a dedicated team of pastors and
                church leaders serving communities throughout Pakistan. Together, they are
                advancing the Gospel in powerful and practical ways.
              </p>
              <p>
                In areas where families are trapped in generational slavery within brick
                factories, micro schools have been established to give children access to
                education, dignity, and hope for a different future. At the same time, the
                message of Christ is spreading, with over 150 house churches being planted
                as new believers gather, grow, and share their faith.
              </p>
              <p>
                <Brand>MIA</Brand> helps support these ministries by providing food for struggling
                families, textbooks for students, and Bibles for new believers. Through
                these combined efforts, lives are being transformed—both physically and
                spiritually—as the light of the Gospel continues to shine in some of the
                darkest places.
              </p>
            </div>
            <div className="mt-7">
              <a href={give.pakistan} target="_blank" rel="noopener noreferrer" className="btn-gold">
                Support Pakistan Ministry
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Pakistan photos */}
      <section className="bg-[#F7F5F2] section-padding">
        <div className="container-x">
          <Reveal className="text-center max-w-2xl mx-auto mb-10">
            <hr className="gold-line center" />
            <h2 className="text-3xl md:text-4xl font-bold">Pakistan Ministry Photos</h2>
          </Reveal>
          <ImageGallery images={pakistanGallery} />
        </div>
      </section>

      <Scripture
        quote="Go therefore and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit."
        ref="Matthew 28:19 (NKJV)"
      />

      {/* Support */}
      <section className="bg-white section-padding">
        <div className="container-x">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <hr className="gold-line center" />
            <h2 className="text-3xl md:text-4xl font-bold">Support Global Outreach</h2>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
            <DonationCard
              title="Serbia Ministry"
              description="Support church planting and pastoral training in post-communist Serbia. Help build the evangelical church in difficult soil."
              image={media.serbiaChurch}
              donateLink={give.serbia}
            />
            <DonationCard
              title="Pakistan Ministry"
              description="Support the Mehmood family's courageous evangelistic ministry in one of the world's most challenging mission fields."
              image={media.pakistan}
              donateLink={give.pakistan}
            />
          </div>
        </div>
      </section>
    </>
  );
}
