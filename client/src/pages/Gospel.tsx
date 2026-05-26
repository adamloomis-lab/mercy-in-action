import { Link } from "wouter";
import { media } from "../lib/media";
import { useSeo } from "../lib/seo";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";

const verses = [
  { q: "For we all have sinned and fall short of the glory of God.", r: "Romans 3:23" },
  {
    q: "The wages of sin is death (eternal life in hell), but the gift of God is eternal life in Christ Jesus our Lord.",
    r: "Romans 6:23",
  },
  {
    q: "For God so loved the world (you) that He gave His only begotten Son that whosoever believes in Him should not perish but have everlasting life.",
    r: "John 3:16",
  },
  { q: "Whoever (you) calls upon the name of the Lord shall be saved.", r: "Romans 10:13" },
];

export default function Gospel() {
  useSeo({
    title: "Are You Right With God? | Mercy in Action International",
    description:
      "The most important question you will ever answer. Learn how to be assured of eternal life through Jesus Christ.",
    path: "/gospel",
    image: media.heroFaith,
  });

  return (
    <>
      <PageHero
        image={media.heroFaith}
        headline="Are You Right With God?"
        subheadline="The most important question you will ever answer."
        overlay={0.65}
      />

      {/* Intro */}
      <section className="bg-white section-padding">
        <div className="container-x max-w-3xl space-y-4 text-[#444] leading-relaxed">
          <Reveal>
            <p>
              Most people we talk to say they believe in God, heaven and hell. And many
              are trying to find out how they can be assured of somehow going to heaven
              when they die. They know they need to do something, but what?
            </p>
            <p>
              Some put their faith in a pastor or a church or a denomination. Some think
              works is the answer and that somehow God weighs the good against the bad and
              then decides where you will spend eternity.
            </p>
          </Reveal>
        </div>
      </section>

      {/* The Bible Answer */}
      <section className="bg-[#1A1A1A] text-white section-padding">
        <div className="container-x max-w-2xl text-center font-heading text-2xl md:text-3xl space-y-3">
          <p>A church can't save you.</p>
          <p>A priest or pastor can't save you.</p>
          <p>A denomination or religion can't save you.</p>
          <p>Good works won't save you.</p>
          <p className="text-[#C9A84C] font-bold">And you can't save yourself.</p>
        </div>
      </section>

      {/* God's provision */}
      <section className="bg-white section-padding">
        <div className="container-x max-w-3xl space-y-5 text-[#444] leading-relaxed">
          <p>
            God provided for our salvation by giving His very own Son, Jesus, as the only
            perfect sacrifice for our sins. Jesus shed His blood, gave His life, and took
            our sins upon Himself as He hung on the cross at Calvary. The old song says it
            all:
          </p>
          <blockquote className="bg-[#F7F5F2] border-l-4 border-[#C9A84C] p-6 font-heading italic text-xl text-[#1a1a1a]">
            He paid a debt He did not owe. I owed a debt I could not pay.
          </blockquote>
          <p>
            But it didn't stop at the cross. To prove that He was, in fact, the Son of
            God, God raised Him from the dead! We don't serve a dead God. Our Lord and
            Savior, Jesus Christ is alive and offers the free gift of eternal life to
            everyone who believes in Him and what He has done.
          </p>
          <p>
            God loves His creation (mankind) and He loves you and wants the best for you,
            here and now, and in eternity. And don't ever think you've done something so
            bad that God could never forgive you.
          </p>
        </div>
      </section>

      {/* Here Is What the Bible Says */}
      <section className="bg-[#F7F5F2] section-padding">
        <div className="container-x">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <hr className="gold-line center" />
            <h2 className="text-3xl md:text-4xl font-bold">Here Is What the Bible Says</h2>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
            {verses.map((v, i) => (
              <Reveal key={v.r} delay={i * 70}>
                <div className="bg-white rounded-lg p-7 h-full border-l-4 border-[#C9A84C]">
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

      {/* Call */}
      <section className="bg-[#1A1A1A] text-white section-padding">
        <div className="container-x max-w-2xl text-center">
          <p className="text-xl md:text-2xl font-heading leading-relaxed">
            Hell was prepared for the devil and his demons, not for you. Say “no” to the
            devil and “yes” to Jesus.
          </p>
          <p className="mt-5 text-2xl md:text-3xl font-bold text-[#C9A84C] font-heading">
            The choice is yours. Do it now!
          </p>
        </div>
      </section>

      {/* A Prayer of Salvation */}
      <section className="bg-white section-padding">
        <div className="container-x max-w-3xl">
          <Reveal>
            <hr className="gold-line" />
            <h2 className="text-3xl md:text-4xl font-bold">A Prayer of Salvation</h2>
            <p className="mt-5 text-[#444] leading-relaxed">
              If you want assurance that you will go to heaven when you die, pray this
              prayer:
            </p>
            <blockquote className="mt-5 bg-[#F7F5F2] border border-[#E5E2DD] rounded-lg p-7 italic text-[#444] leading-relaxed">
              God, I come into Your presence. I confess I am a sinner in need of a Savior.
              Free me and cleanse me from all of my sins by the blood of Your Son, Jesus.
              Fill me with Your Holy Spirit that I may be equipped to serve You and You
              alone to the best of my ability. Jesus, I now confess You are my Lord and
              Savior, and believe in my heart that God raised You from the dead. And since
              You are alive, I know You have heard my prayer. Thank You, God, that my
              spirit is now saved, born again and right with You, and that heaven is my
              future home. In Jesus' name, Amen.
            </blockquote>
            <p className="mt-5 text-[#444] leading-relaxed">
              If you prayed that prayer, we would love to hear from you.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <Link href="/contact" className="btn-gold">
                Contact Us
              </Link>
              <Link href="/faith" className="btn-secondary">
                Our Statement of Faith
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
