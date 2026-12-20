import { Bot, Cloud, CreditCard, Layout, Palette, Server } from "lucide-react";
import { stackGroups } from "@/data/portfolio";
import Reveal from "./Reveal";
import GlassCard from "./GlassCard";
import { SectionHead } from "./About";

const icons = { layout: Layout, server: Server, cloud: Cloud, bot: Bot, wallet: CreditCard, palette: Palette };
const tints = [
  "bg-indigo-100 text-indigo-600",
  "bg-cyan-100 text-cyan-600",
  "bg-sky-100 text-sky-600",
  "bg-pink-100 text-pink-600",
  "bg-emerald-100 text-emerald-600",
  "bg-amber-100 text-amber-600",
];

export default function TechStack() {
  return (
    <section id="skills" className="scroll-mt-20 bg-gradient-to-b from-indigo-50/70 to-white/60">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
        <SectionHead eyebrow="Skills" title="Tools I use to build your project" sub="Everything from design to launch." />
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {stackGroups.map((g, i) => {
            const Icon = icons[g.icon];
            return (
              <Reveal key={g.title} delay={(i % 3) * 90}>
                <GlassCard className="h-full p-6">
                  <div className="flex items-center gap-3">
                    <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${tints[i]}`}>
                      <Icon size={20} />
                    </span>
                    <h3 className="font-display text-lg font-semibold text-slate-900">{g.title}</h3>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {g.items.map((t) => (
                      <span
                        key={t}
                        className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 transition hover:border-indigo-300 hover:text-indigo-700"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </GlassCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
