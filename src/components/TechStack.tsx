import { Layout, Server, Cloud, Bot, ShieldCheck, Palette, TrendingUp } from "lucide-react";
import { stackGroups } from "@/data/portfolio";
import Reveal from "./Reveal";
import GlassCard from "./GlassCard";
import { SectionHead } from "./About";

const icons = {
  layout: Layout,
  server: Server,
  cloud: Cloud,
  bot: Bot,
  shield: ShieldCheck,
  palette: Palette,
  chart: TrendingUp,
};

export default function TechStack() {
  return (
    <section id="stack" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24">
      <SectionHead
        eyebrow="02 · stack"
        title="The toolkit behind the systems"
        sub="From pixel-level UI to tenant-isolated databases and automated workflows."
      />
      <div className="mt-10 grid gap-4 md:grid-cols-6">
        {stackGroups.map((g, i) => {
          const Icon = icons[g.icon];
          return (
            <Reveal key={g.title} delay={(i % 3) * 90} className={g.span}>
              <GlassCard className="h-full p-6">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-cyan-300/20 bg-cyan-300/10 text-cyan-300">
                    <Icon size={19} />
                  </span>
                  <h3 className="font-display text-lg font-semibold text-white">{g.title}</h3>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {g.items.map((t) => (
                    <span
                      key={t}
                      className="font-tech rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11.5px] text-slate-300 transition hover:border-cyan-300/40 hover:text-cyan-200"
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
    </section>
  );
}
