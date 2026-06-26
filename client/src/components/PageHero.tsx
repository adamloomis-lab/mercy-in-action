import type { ReactNode } from "react";

type Props = {
  image: string;
  headline: string;
  subheadline?: ReactNode;
  ctaText?: string;
  ctaHref?: string;
  ctaExternal?: boolean;
  overlay?: number;
};

export default function PageHero({
  image,
  headline,
  subheadline,
  ctaText,
  ctaHref,
  ctaExternal = false,
  overlay = 0.55,
}: Props) {
  return (
    <section className="relative flex items-center justify-center min-h-[52vh] md:min-h-[60vh] overflow-hidden">
      <img
        src={image}
        alt={headline}
        className="absolute inset-0 w-full h-full object-cover ken-burns"
      />
      <div
        className="absolute inset-0"
        style={{ background: `rgba(26,26,26,${overlay})` }}
      />
      <div className="container-x relative z-10 text-center text-white pt-24 pb-16">
        <hr className="gold-line center" />
        <h1 className="text-4xl md:text-6xl font-bold leading-tight">{headline}</h1>
        {subheadline && (
          <p className="mt-5 max-w-2xl mx-auto text-lg md:text-xl text-white/85">
            {subheadline}
          </p>
        )}
        {ctaText && ctaHref && (
          <div className="mt-8">
            <a
              href={ctaHref}
              className="btn-gold"
              {...(ctaExternal
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              {ctaText}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
