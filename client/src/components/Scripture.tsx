export default function Scripture({ quote, ref }: { quote: string; ref: string }) {
  return (
    <section className="bg-[#1A1A1A] text-white section-padding">
      <div className="container-x max-w-3xl text-center">
        <blockquote className="text-2xl md:text-3xl font-heading italic leading-relaxed">
          “{quote}”
        </blockquote>
        <cite className="block mt-6 not-italic text-[#C9A84C] uppercase tracking-wider text-sm">
          — {ref}
        </cite>
      </div>
    </section>
  );
}
