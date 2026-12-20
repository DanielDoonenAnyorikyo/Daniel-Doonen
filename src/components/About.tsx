import { Bot, Building2, Globe, LayoutDashboard } from "lucide-react";
import { aboutFacts, offers, profile } from "@/data/portfolio";
import Reveal from "./Reveal";
import GlassCard from "./GlassCard";

export function SectionHead({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <Reveal>
      <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-indigo-600">
        {eyebrow}
      </span>
      <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">{title}</h2>
      {sub && <p className="mt-3 max-w-2xl text-base text-slate-600 sm:text-lg">{sub}</p>}
    </Reveal>
  );
}

const offerIcons = { globe: Globe, app: LayoutDashboard, building: Building2, bot: Bot };
const offerColors = [
  "bg-indigo-100 text-indigo-600",
  "bg-cyan-100 text-cyan-600",
  "bg-emerald-100 text-emerald-600",
  "bg-pink-100 text-pink-600",
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
        <SectionHead eyebrow="About me" title="Practical software for real problems" />

        <div className="mt-10 grid gap-5 md:grid-cols-5">
          <Reveal className="md:col-span-3">
            <GlassCard className="h-full p-6 sm:p-8">
              <div className="space-y-4 text-base leading-relaxed text-slate-600 sm:text-[17px]">
                {profile.bio.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </GlassCard>
          </Reveal>
          <Reveal delay={120} className="md:col-span-2">
            <GlassCard className="h-full p-6 sm:p-8">
              <dl className="space-y-5">
                {aboutFacts.map((f) => (
                  <div key={f.k}>
                    <dt className="text-xs font-semibold uppercase tracking-widest text-indigo-500">{f.k}</dt>
                    <dd className="mt-1 text-slate-800">{f.v}</dd>
                  </div>
                ))}
              </dl>
            </GlassCard>
          </Reveal>
        </div>

        <h3 className="font-display mt-14 text-2xl font-bold text-slate-900">What I can build for you</h3>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {offers.map((o, i) => {
            const Icon = offerIcons[o.icon];
            return (
              <Reveal key={o.title} delay={i * 80}>
                <GlassCard className="h-full p-6">
                  <span className={`grid h-12 w-12 place-items-center rounded-2xl ${offerColors[i]}`}>
                    <Icon size={22} />
                  </span>
                  <h4 className="font-display mt-4 text-lg font-semibold text-slate-900">{o.title}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{o.text}</p>
                </GlassCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
