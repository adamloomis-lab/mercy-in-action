import { useState } from "react";
import { MapPin, Phone, Mail } from "lucide-react";
import { media } from "../lib/media";
import { phones } from "../lib/config";
import { useSeo } from "../lib/seo";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import Brand from "../components/Brand";

const regions = [
  { country: "Kenya", note: "MCDC & Maasai Bush" },
  { country: "Serbia", note: "Church Planting" },
  { country: "Pakistan", note: "Evangelistic Ministry" },
  { country: "USA", note: "Headquarters" },
];

const encode = (data: Record<string, string>) =>
  Object.keys(data)
    .map((k) => encodeURIComponent(k) + "=" + encodeURIComponent(data[k]))
    .join("&");

export default function Contact() {
  useSeo({
    title: "Contact Us | Mercy in Action International",
    description:
      "Reach out to Mercy in Action International with questions, prayer requests, partnership inquiries, or to sponsor a child.",
    path: "/contact",
    image: media.children6,
  });

  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setError(false);
    const form = e.currentTarget;
    const fd = new FormData(form);
    const data: Record<string, string> = { "form-name": "contact" };
    fd.forEach((v, k) => (data[k] = String(v)));
    try {
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode(data),
      });
      if (!res.ok) throw new Error();
      setSent(true);
      form.reset();
    } catch {
      setError(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageHero
        image={media.children6}
        headline="Contact Us"
        subheadline="We'd love to hear from you. Reach out with questions, prayer requests, or partnership inquiries."
      />

      <section className="bg-white section-padding">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          {/* Left: contact info */}
          <div className="lg:col-span-5">
            <Reveal>
              <hr className="gold-line" />
              <h2 className="text-3xl font-bold">Get in Touch</h2>
              <div className="mt-8 space-y-7">
                <div className="flex gap-4">
                  <span className="shrink-0 w-11 h-11 rounded-full bg-[#C9A84C]/15 flex items-center justify-center text-[#C9A84C]">
                    <MapPin size={20} />
                  </span>
                  <div>
                    <p className="font-bold">Bob and Ruby Hoke, Founders</p>
                    <p className="text-[#555]">13311 W. Serenade Cir, Sun City West, AZ 85375</p>
                    <p className="text-[#555] mt-1">
                      <a href={`tel:${phones.bob.tel}`} className="hover:text-[#C9A84C]">{phones.bob.label}</a> (Bob),{" "}
                      <a href={`tel:${phones.ruby.tel}`} className="hover:text-[#C9A84C]">{phones.ruby.label}</a> (Ruby)
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="shrink-0 w-11 h-11 rounded-full bg-[#C9A84C]/15 flex items-center justify-center text-[#C9A84C]">
                    <Phone size={20} />
                  </span>
                  <div>
                    <p className="font-bold">Lori Loomis, Office Administrator</p>
                    <p className="text-[#555]">573 Goodale Road, Jefferson, OH 44047</p>
                    <p className="text-[#555] mt-1">
                      <a href={`tel:${phones.lori.tel}`} className="hover:text-[#C9A84C]">{phones.lori.label}</a>
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="shrink-0 w-11 h-11 rounded-full bg-[#C9A84C]/15 flex items-center justify-center text-[#C9A84C]">
                    <Mail size={20} />
                  </span>
                  <div>
                    <p className="font-bold">Email</p>
                    <p className="text-[#555]">
                      For general inquiries, partnership discussions, or prayer requests,
                      please use the contact form or reach out via mail.
                    </p>
                  </div>
                </div>
                <div className="bg-[#F7F5F2] border border-[#E5E2DD] rounded-lg p-6">
                  <h3 className="font-bold">Tax Information</h3>
                  <p className="mt-2 text-[#555] leading-relaxed">
                    <Brand>Mercy in Action International</Brand> is a registered 501(c)3 nonprofit
                    organization. All donations are tax-deductible to the fullest extent of
                    the law. EIN available upon request.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right: form */}
          <div className="lg:col-span-7">
            <Reveal delay={120}>
              <div className="bg-[#F7F5F2] border border-[#E5E2DD] rounded-lg p-8">
                <h3 className="text-2xl font-bold">Let's Get Started</h3>
                <p className="mt-3 text-[#444]">Let's get started with:</p>
                <ul className="mt-2 list-disc list-inside text-[#555] space-y-1">
                  <li>Your child sponsorship</li>
                  <li>Your ministry donation</li>
                  <li>Your interest in hosting the Hokes for a speaking engagement</li>
                </ul>
                <p className="mt-3 text-[#444]">
                  Complete the form below to receive more information.
                </p>

                {sent ? (
                  <div className="mt-6 bg-white border border-[#C9A84C] rounded-lg p-6 text-center">
                    <p className="text-lg font-bold text-[#1a1a1a]">Thank you!</p>
                    <p className="mt-2 text-[#555]">
                      Your message has been received. We'll be in touch soon.
                    </p>
                  </div>
                ) : (
                  <form
                    name="contact"
                    method="POST"
                    data-netlify="true"
                    netlify-honeypot="bot-field"
                    onSubmit={onSubmit}
                    className="mt-6 space-y-4"
                  >
                    <input type="hidden" name="form-name" value="contact" />
                    <p className="hidden">
                      <label>
                        Don't fill this out: <input name="bot-field" />
                      </label>
                    </p>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="name" className="block text-sm font-semibold mb-1">
                          Name *
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required
                          placeholder="Your name"
                          className="w-full rounded-md border border-[#DDD] bg-white px-4 py-3 focus-visible:outline-none focus:border-[#C9A84C]"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-semibold mb-1">
                          Email *
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          placeholder="your@email.com"
                          className="w-full rounded-md border border-[#DDD] bg-white px-4 py-3 focus-visible:outline-none focus:border-[#C9A84C]"
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="subject" className="block text-sm font-semibold mb-1">
                        Subject
                      </label>
                      <input
                        id="subject"
                        name="subject"
                        type="text"
                        placeholder="How can we help?"
                        className="w-full rounded-md border border-[#DDD] bg-white px-4 py-3 focus-visible:outline-none focus:border-[#C9A84C]"
                      />
                    </div>
                    <div>
                      <label htmlFor="message" className="block text-sm font-semibold mb-1">
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={6}
                        required
                        placeholder="Your message..."
                        className="w-full rounded-md border border-[#DDD] bg-white px-4 py-3 focus-visible:outline-none focus:border-[#C9A84C]"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-semibold mb-1">
                        Phone
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="(555) 555-5555"
                        className="w-full rounded-md border border-[#DDD] bg-white px-4 py-3 focus-visible:outline-none focus:border-[#C9A84C]"
                      />
                    </div>
                    {error && (
                      <p className="text-[#C0392B] text-sm">
                        Something went wrong. Please try again or call us directly.
                      </p>
                    )}
                    <button type="submit" disabled={submitting} className="btn-gold w-full disabled:opacity-60">
                      {submitting ? "Sending…" : "Send Message"}
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Where We Work */}
      <section className="bg-[#F7F5F2] section-padding">
        <div className="container-x">
          <Reveal className="max-w-3xl mx-auto text-center mb-10">
            <hr className="gold-line center" />
            <h2 className="text-3xl md:text-4xl font-bold">Where We Work</h2>
            <p className="mt-4 text-[#444] leading-relaxed">
              Our founders are based in Sun City West, Arizona, with our administrative
              office in Jefferson, Ohio. Our work spans four countries: Kenya, Serbia,
              Pakistan, and the United States.
            </p>
          </Reveal>
          <div className="grid gap-6 grid-cols-2 lg:grid-cols-4 max-w-4xl mx-auto">
            {regions.map((r) => (
              <div key={r.country} className="bg-white border border-[#E5E2DD] rounded-lg p-6 text-center">
                <p className="text-xl font-bold">{r.country}</p>
                <p className="mt-1 text-[#767676] text-sm">{r.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
