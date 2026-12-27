import { useEffect, useRef, useState } from "react";
import { Loader2, X } from "lucide-react";
import { FloatField } from "./FluidField";
import { phones } from "../lib/config";
import { payLink, requestSponsor } from "../lib/sponsor";

type Props = {
  child: { name: string; id: string; photo: string };
  price: string;
  link: string;
  onClose: () => void;
  onTaken: () => void;
};

export default function SponsorDialog({ child, price, link, onClose, onTaken }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "", website: "" });
  const [state, setState] = useState<"ready" | "sending" | "taken" | "failed">("ready");

  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
  }, []);

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (state === "sending") return;
    setState("sending");
    const result = await requestSponsor({ child: child.id, ...form });
    if (result === "held") {
      window.location.assign(payLink(link, child.id));
      return;
    }
    setState(result);
    if (result === "taken") onTaken();
  }

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && state !== "sending" && ref.current?.close()}
      aria-labelledby="sponsor-title"
      className="m-auto w-[min(32rem,calc(100vw-2rem))] max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-lg bg-[#F7F5F2] p-0 text-[#1a1a1a] backdrop:bg-black/60"
    >
      <div className="p-6 sm:p-8">
        <div className="flex items-start gap-4">
          <img src={child.photo} alt="" className="h-20 w-16 shrink-0 rounded-md object-cover" />
          <div className="flex-1">
            <h2 id="sponsor-title" className="text-2xl font-bold">
              {state === "taken" ? `${child.name} was just chosen` : `Sponsor ${child.name}`}
            </h2>
            <p className="mt-1 text-[#555]">
              {child.id} · {price} a month
            </p>
          </div>
          <button type="button" onClick={() => ref.current?.close()} aria-label="Close" className="-mr-2 -mt-2 flex h-11 w-11 items-center justify-center rounded-full text-[#555] hover:bg-black/5">
            <X size={22} />
          </button>
        </div>

        {state === "taken" ? (
          <div className="mt-6" role="status">
            <p className="text-[#444]">
              Someone else has started sponsoring {child.name}. Thank you for your heart to help. The other
              children on this page are still waiting.
            </p>
            <button type="button" onClick={() => ref.current?.close()} className="btn-gold mt-6">
              See the other children
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <p className="text-[#444]">
              Tell us who you are so we can connect you with {child.name}. The next page is where you set up
              your monthly gift.
            </p>
            <FloatField idPrefix="sponsor" name="name" label="Your name" value={form.name} onChange={onChange} required />
            <FloatField idPrefix="sponsor" name="email" label="Email" type="email" value={form.email} onChange={onChange} required />
            <FloatField idPrefix="sponsor" name="phone" label="Phone (optional)" type="tel" value={form.phone} onChange={onChange} />
            <div className="hidden" aria-hidden="true">
              <label>
                Leave this empty <input name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={onChange} />
              </label>
            </div>
            {state === "failed" && (
              <p role="alert" className="text-[#9b1c1c]">
                That didn't go through. Please try again, or call Lori at{" "}
                <a href={`tel:${phones.lori.tel}`} className="underline">
                  {phones.lori.label}
                </a>{" "}
                and she will set it up with you.
              </p>
            )}
            <button type="submit" disabled={state === "sending"} className="btn-gold w-full disabled:opacity-70">
              {state === "sending" ? (
                <>
                  <Loader2 size={18} className="animate-spin" /> One moment
                </>
              ) : (
                "Continue to gift"
              )}
            </button>
          </form>
        )}
      </div>
    </dialog>
  );
}
