import { aboutFacts, profile } from "@/data/portfolio";
import Reveal from "./Reveal";
import GlassCard from "./GlassCard";

export function SectionHead({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <Reveal>
      <p className="font-tech text-xs uppercase tracking-[0.25em] text-cyan-300">{`// ${eyebrow}`}</p>
      <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">{title}</h2>
      {sub && <p className="mt-4 max-w-2xl text-slate-400">{sub}</p>}
    </Reveal>
  );
}

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24">
      <SectionHead eyebrow="01 · about" title="Execution speed. Clean architecture." />
      <div className="mt-10 grid gap-5 md:grid-cols-5">
        <Reveal className="md:col-span-3">
          <GlassCard className="h-full p-7">
            <div className="space-y-4 text-[17px] leading-relaxed text-slate-300">
              {profile.bio.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </GlassCard>
        </Reveal>
        <Reveal delay={120} className="md:col-span-2">
          <GlassCard className="h-full p-7">
            <dl className="space-y-5">
              {aboutFacts.map((f) => (
                <div key={f.k}>
                  <dt className="font-tech text-[11px] uppercase tracking-widest text-cyan-300/80">{f.k}</dt>
                  <dd className="mt-1 text-slate-200">{f.v}</dd>
                </div>
              ))}
            </dl>
          </GlassCard>
        </Reveal>
      </div>
    </section>
  );
}
