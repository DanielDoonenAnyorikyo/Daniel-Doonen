import { marqueeItems } from "@/data/portfolio";

export default function Marquee() {
  const items = [...marqueeItems, ...marqueeItems];
  return (
    <div
      className="relative overflow-hidden border-y border-white/5 bg-white/[0.015] py-5"
      style={{
        maskImage: "linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)",
        WebkitMaskImage: "linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)",
      }}
    >
      <div className="marquee flex w-max gap-4">
        {items.map((t, i) => (
          <span
            key={i}
            className="font-tech whitespace-nowrap rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-xs text-slate-400"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
