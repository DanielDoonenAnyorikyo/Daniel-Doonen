import { Code, Lightbulb, LifeBuoy, PencilRuler, Plug, Rocket } from "lucide-react";
import { processSteps } from "@/data/portfolio";
import Reveal from "./Reveal";
import GlassCard from "./GlassCard";
import { SectionHead } from "./About";

const icons = { idea: Lightbulb, design: PencilRuler, build: Code, connect: Plug, launch: Rocket, support: LifeBuoy };
const tints = [
  "from-indigo-500 to-violet-500",
  "from-violet-500 to-pink-500",
  "from-cyan-500 to-indigo-500",
  "from-emerald-500 to-cyan-500",
  "from-amber-500 to-rose-500",
  "from-sky-500 to-indigo-500",
];

export default function Workflow() {
  return (
    <section id="process" className="scroll-mt-20 bg-gradient-to-b from-white/60 to-indigo-50/70">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
        <SectionHead eyebrow="My process" title="From idea to launch" sub="A simple, clear way of working, from the first chat to long after launch." />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((s, i) => {
            const Icon = icons[s.icon];
            return (
              <Reveal key={s.title} delay={(i % 3) * 90}>
                <GlassCard className="relative h-full p-6">
                  <span className="font-display absolute right-5 top-4 text-4xl font-bold text-slate-100">{i + 1}</span>
                  <span className={`relative grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-md ${tints[i]}`}>
                    <Icon size={22} />
                  </span>
                  <h3 className="font-display relative mt-4 text-lg font-semibold text-slate-900">{s.title}</h3>
                  <p className="relative mt-1.5 text-sm leading-relaxed text-slate-600">{s.text}</p>
                </GlassCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
