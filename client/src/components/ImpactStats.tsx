import { useEffect, useRef, useState } from "react";

type Stat = { number: number; suffix?: string; label: string };

function CountUp({ target, suffix }: { target: number; suffix?: string }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        const dur = 1400;
        const t0 = performance.now();
        const tick = (t: number) => {
          const p = Math.min((t - t0) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          setVal(Math.round(target * eased));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {val.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function ImpactStats({
  stats,
  bgDark = true,
}: {
  stats: Stat[];
  bgDark?: boolean;
}) {
  const cols =
    stats.length === 4 ? "md:grid-cols-4" : stats.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2";
  return (
    <section
      className={`section-padding ${bgDark ? "bg-[#1A1A1A] text-white" : "bg-white text-[#1a1a1a]"}`}
    >
      <div className="container-x">
        <div className={`grid grid-cols-2 ${cols} gap-8 text-center`}>
          {stats.map((s) => (
            <div key={s.label}>
              <div className="text-4xl md:text-5xl font-bold text-[#C9A84C]">
                <CountUp target={s.number} suffix={s.suffix} />
              </div>
              <div
                className={`mt-2 text-sm md:text-base uppercase tracking-wider ${bgDark ? "text-white/70" : "text-[#555]"}`}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
