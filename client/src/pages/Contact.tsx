import { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  HelpCircle,
  Heart,
  HandHelping,
  Users,
  MessageCircle,
  Send,
  ArrowRight,
  Loader2,
  type LucideIcon,
} from "lucide-react";
import { media } from "../lib/media";
import { phones } from "../lib/config";
import { useSeo } from "../lib/seo";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import Brand from "../components/Brand";
import { FloatField, SuccessCheck } from "../components/FluidField";

// Single-select icon cards. The submitted `value` becomes the `subject` field,
// identical shape to the old free-text subject input, so the Netlify backend
// receives the same data.
const SUBJECT_OPTIONS: { value: string; label: string; icon: LucideIcon }[] = [
  { value: "General Question", label: "General question", icon: HelpCircle },
  { value: "Give / Support", label: "Give / Support", icon: Heart },
  { value: "Prayer Request", label: "Prayer", icon: HandHelping },
  { value: "Volunteer / Serve", label: "Volunteer / Serve", icon: Users },
  { value: "Something Else", label: "Something else", icon: MessageCircle },
];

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

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    phone: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [sentName, setSentName] = useState("");
  const [error, setError] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setError(false);
    const data: Record<string, string> = { "form-name": "contact", ...form };
    try {
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode(data),
      });
      if (!res.ok) throw new Error();
      // Capture first name BEFORE resetting for the personalized thank-you.
      setSentName(form.name.trim().split(/\s+/)[0] || "");
      setSent(true);
      setForm({ name: "", email: "", subject: "", phone: "", message: "" });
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
                  <div
                    className="mt-6 bg-white border border-[#C9A84C]/40 rounded-xl p-8 text-center shadow-[0_24px_60px_-34px_rgba(201,168,76,0.5)]"
                    style={{ animation: "rise 0.8s cubic-bezier(0.16,1,0.3,1) both" }}
                  >
                    <span
                      className="mx-auto mb-5 flex h-16 w-16 items-center justify-center"
                      style={{ animation: "pop 0.5s cubic-bezier(0.34,1.56,0.64,1) both" }}
                    >
                      <SuccessCheck />
                    </span>
                    <h3 className="text-2xl md:text-3xl font-bold text-[#1a1a1a]">
                      {sentName ? `Thank You, ${sentName}!` : "Thank You!"}
                    </h3>
                    <p className="mt-3 text-[#555] max-w-md mx-auto">
                      Your message is on its way to our team. We'll be in touch
                      soon. Need to reach us right now? Give us a call and we'll
                      help you today.
                    </p>
                    <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
                      <a
                        href={`tel:${phones.lori.tel}`}
                        className="group relative inline-flex items-center gap-2 overflow-hidden btn-gold"
                      >
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-white/30 blur-md group-hover:[animation:sheen_0.9s_ease]"
                        />
                        <Phone size={16} /> {phones.lori.label}
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSent(false);
                          setSentName("");
                        }}
                        className="text-[#a98a37] text-sm font-medium border-b border-[#C9A84C]/50 pb-0.5 hover:text-[#8a6f29] hover:border-[#8a6f29] transition-colors"
                      >
                        Send another message
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    name="contact"
                    method="POST"
                    data-netlify="true"
                    netlify-honeypot="bot-field"
                    onSubmit={onSubmit}
                    className="mt-6 space-y-5"
                  >
                    <input type="hidden" name="form-name" value="contact" />
                    <p className="hidden">
                      <label>
                        Don't fill this out: <input name="bot-field" />
                      </label>
                    </p>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <FloatField
                        name="name"
                        label="Name"
                        value={form.name}
                        onChange={handleChange}
                        required
                      />
                      <FloatField
                        name="email"
                        label="Email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <FloatField
                      name="phone"
                      label="Phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                    />

                    {/* Subject as single-select icon cards. Submits via the
                        hidden `subject` input, identical to the old field. */}
                    <input type="hidden" name="subject" value={form.subject} />
                    <fieldset>
                      <legend className="mb-3 block text-xs font-semibold tracking-[0.12em] uppercase text-[#8a857a]">
                        How can we help?
                      </legend>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                        {SUBJECT_OPTIONS.map((o) => {
                          const active = form.subject === o.value;
                          const Icon = o.icon;
                          return (
                            <button
                              key={o.value}
                              type="button"
                              aria-pressed={active}
                              onClick={() =>
                                setForm((prev) => ({
                                  ...prev,
                                  subject: active ? "" : o.value,
                                }))
                              }
                              className={`flex flex-col items-start gap-2 rounded-lg border px-3.5 py-3.5 text-left text-sm transition-all duration-200 active:scale-[0.98] ${
                                active
                                  ? "border-[#C9A84C] bg-[#C9A84C] text-[#1a1a1a] shadow-[0_10px_24px_-12px_rgba(201,168,76,0.8)]"
                                  : "border-[#1a1a1a]/12 bg-white text-[#1a1a1a] hover:border-[#C9A84C] hover:bg-[#FAF8F3]"
                              }`}
                            >
                              <Icon
                                size={22}
                                className={active ? "text-[#1a1a1a]" : "text-[#a98a37]"}
                                strokeWidth={1.75}
                              />
                              <span className="font-semibold leading-tight">
                                {o.label}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>

                    <FloatField
                      name="message"
                      label="Your message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      textarea
                      rows={6}
                    />

                    {error && (
                      <p className="text-[#C0392B] text-sm">
                        Something went wrong. Please try again or call us directly.
                      </p>
                    )}
                    <button
                      type="submit"
                      disabled={submitting}
                      className="group relative btn-gold w-full overflow-hidden disabled:opacity-60"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-white/30 blur-md group-hover:[animation:sheen_0.9s_ease]"
                      />
                      {submitting ? (
                        <>
                          <Loader2 size={16} className="animate-spin" /> Sending
                        </>
                      ) : (
                        <>
                          <Send size={15} /> Send Message{" "}
                          <ArrowRight
                            size={16}
                            className="transition-transform duration-300 group-hover:translate-x-1"
                          />
                        </>
                      )}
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
