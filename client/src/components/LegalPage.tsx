import type { ReactNode } from "react";

export default function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <section className="bg-white section-padding">
      <div className="container-x max-w-3xl">
        <hr className="gold-line" />
        <h1 className="text-4xl font-bold">{title}</h1>
        <p className="mt-2 text-sm text-[#767676]">Last updated: {updated}</p>
        <div className="mt-8 space-y-6 text-[#444] leading-relaxed [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-[#1a1a1a] [&_h2]:mt-8 [&_a]:text-[#C9A84C] [&_a]:underline">
          {children}
        </div>
      </div>
    </section>
  );
}
