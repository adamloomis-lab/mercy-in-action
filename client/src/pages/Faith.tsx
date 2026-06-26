import { Link } from "wouter";
import { media } from "../lib/media";
import { give } from "../lib/config";
import { useSeo } from "../lib/seo";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import Scripture from "../components/Scripture";
import Brand from "../components/Brand";

const verses = [
  {
    q: "Pure and undefiled religion before God and the Father is this: to visit orphans and widows in their trouble, and to keep oneself unspotted from the world.",
    r: "James 1:27 (NKJV)",
  },
  {
    q: "How beautiful on the mountains are the feet of those who bring good news, who proclaim peace, who bring good tidings, who proclaim salvation.",
    r: "Isaiah 52:7 (NIV)",
  },
  {
    q: "Go therefore and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit.",
    r: "Matthew 28:19 (NKJV)",
  },
  {
    q: "For I was hungry and you gave me something to eat, I was thirsty and you gave me something to drink, I was a stranger and you invited me in.",
    r: "Matthew 25:35 (NIV)",
  },
];

export default function Faith() {
  useSeo({
    title: "Our Faith | Mercy in Action International",
    description:
      "The Gospel of Jesus Christ is the foundation of everything we do. Read the Statement of Faith of Mercy in Action International.",
    path: "/faith",
    image: media.heroFaith,
  });

  return (
    <>
      <PageHero
        image={media.heroFaith}
        headline="Our Faith"
        subheadline="The Gospel of Jesus Christ is the foundation of everything we do."
        overlay={0.6}
      />

      {/* Statement of Faith */}
      <section className="bg-white section-padding">
        <div className="container-x max-w-3xl">
          <Reveal>
            <hr className="gold-line" />
            <h2 className="text-3xl md:text-4xl font-bold">Statement of Faith</h2>
            <div className="mt-5 space-y-4 text-[#444] leading-relaxed">
              <p>
                <Brand>Mercy in Action International</Brand> is a Christian organization. Our faith in
                Jesus Christ is not merely a label — it is the driving force behind every
                meal served, every child educated, every church planted, and every life
                touched by our ministry.
              </p>
              <p>
                We believe that the Bible is the inspired, infallible Word of God and the
                ultimate authority for faith and practice. We believe in one God,
                eternally existing in three persons: Father, Son, and Holy Spirit.
              </p>
              <p>
                We believe that Jesus Christ is the Son of God, born of a virgin, who
                lived a sinless life, died on the cross for the sins of humanity, rose
                bodily from the dead, and ascended to heaven where He sits at the right
                hand of the Father.
              </p>
              <p>
                We believe that salvation is by grace alone, through faith alone, in
                Christ alone. No amount of good works can earn salvation — it is a free
                gift from God to all who believe.
              </p>
              <p>
                We believe that the church is the body of Christ on earth, called to
                worship God, make disciples, and serve the poor and marginalized. We
                believe in the Great Commission — the command of Jesus to go into all the
                world and preach the Gospel to every creature.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <Scripture
        quote="For God so loved the world that He gave His only begotten Son, that whoever believes in Him should not perish but have everlasting life."
        ref="John 3:16 (NKJV)"
      />

      {/* Why Faith Drives Our Work */}
      <section className="bg-[#F7F5F2] section-padding">
        <div className="container-x max-w-3xl">
          <Reveal>
            <hr className="gold-line" />
            <h2 className="text-3xl md:text-4xl font-bold">Why Faith Drives Our Work</h2>
            <div className="mt-5 space-y-4 text-[#444] leading-relaxed">
              <p>
                We do not serve the poor simply because it is a good thing to do. We
                serve because Jesus commanded us to. We feed the hungry because He fed the
                hungry. We care for orphans because He calls us to defend the fatherless.
                We preach the Gospel because He told us to go into all the world.
              </p>
              <p>
                Our humanitarian work and our evangelistic work are inseparable. We
                believe that meeting physical needs opens doors for the Gospel, and that
                the Gospel transforms lives in ways that no amount of material aid ever
                could.
              </p>
              <p>
                Every child at MCDC hears the Gospel. Every Maasai boma we visit hears the
                Gospel. Every community we serve in Serbia and Pakistan hears the Gospel.
                This is not an afterthought — it is the heart of who we are.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Scriptures That Guide Us */}
      <section className="bg-white section-padding">
        <div className="container-x">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <hr className="gold-line center" />
            <h2 className="text-3xl md:text-4xl font-bold">Scriptures That Guide Us</h2>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
            {verses.map((v, i) => (
              <Reveal key={v.r} delay={i * 70}>
                <div className="bg-[#F7F5F2] rounded-lg p-7 h-full border-l-4 border-[#C9A84C]">
                  <p className="italic text-[#444] leading-relaxed">“{v.q}”</p>
                  <p className="mt-4 text-sm uppercase tracking-wider text-[#C9A84C] font-semibold">
                    — {v.r}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#1A1A1A] text-white section-padding">
        <div className="container-x max-w-3xl text-center">
          <Reveal>
            <hr className="gold-line center" />
            <h2 className="text-3xl md:text-4xl font-bold">Join Us in This Mission</h2>
            <p className="mt-4 text-white/80 leading-relaxed">
              Whether through prayer, giving, or partnership — you can be part of what God
              is doing through <Brand>Mercy in Action International</Brand>.
            </p>
            <div className="mt-7 flex flex-wrap gap-4 justify-center">
              <Link href="/gospel" className="btn-gold">
                Are You Right With God?
              </Link>
              <a href={give.general} target="_blank" rel="noopener noreferrer" className="btn-outline-white">
                Give Today
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
