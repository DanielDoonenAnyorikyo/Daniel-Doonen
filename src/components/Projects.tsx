import { ArrowUpRight, GraduationCap, HeartHandshake, HeartPulse, MessagesSquare, ShieldCheck, Star, Truck } from "lucide-react";
import { projects, type Project } from "@/data/portfolio";
import Reveal from "./Reveal";
import GlassCard from "./GlassCard";
import { SectionHead } from "./About";

const projectIcons = {
  grad: GraduationCap,
  social: MessagesSquare,
  shield: ShieldCheck,
  truck: Truck,
  heart: HeartPulse,
  care: HeartHandshake,
};

/** Shows a real screenshot if `image` is set, otherwise a clean illustrated preview. */
function Preview({ p }: { p: Project }) {
  const Icon = projectIcons[p.icon];
  if (p.image) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={p.image} alt={`${p.name} screenshot`} loading="lazy" className="h-full w-full object-cover object-top" />;
  }
  return (
    <div className={`relative h-full w-full overflow-hidden bg-gradient-to-br ${p.accent}`}>
      <div className="absolute inset-x-6 bottom-0 top-6 rounded-t-xl bg-white shadow-xl ring-1 ring-slate-900/5 sm:inset-x-10">
        <div className="flex items-center gap-1.5 border-b border-slate-100 px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-rose-300" />
          <span className="h-2 w-2 rounded-full bg-amber-300" />
          <span className="h-2 w-2 rounded-full bg-emerald-300" />
          <span className="ml-2 h-2.5 flex-1 rounded-full bg-slate-100" />
        </div>
        <div className="space-y-2 p-4 pt-10">
          <div className="h-2.5 w-2/3 rounded bg-slate-100" />
          <div className="h-2.5 w-full rounded bg-slate-100" />
          <div className="h-2.5 w-4/5 rounded bg-slate-100" />
        </div>
      </div>
      <span className="absolute left-1/2 top-[42%] grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl bg-white text-indigo-600 shadow-lg sm:h-16 sm:w-16">
        <Icon size={28} />
      </span>
    </div>
  );
}

function Chips({ stack }: { stack: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {stack.map((t) => (
        <span key={t} className="rounded-md bg-slate-100 px-2 py-1 text-[11px] font-medium text-slate-700">
          {t}
        </span>
      ))}
    </div>
  );
}

function Badge({ text }: { text: string }) {
  return (
    <span className="rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700">
      {text}
    </span>
  );
}

function VisitLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:scale-[1.03]"
    >
      {label} <ArrowUpRight size={15} />
    </a>
  );
}

export default function Projects() {
  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="scroll-mt-20 bg-gradient-to-b from-white/60 via-sky-50/70 to-white/60">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
        <SectionHead eyebrow="Projects" title="Things I've built" sub="A few products and websites I've worked on." />

        {featured && (
          <Reveal delay={80}>
            <GlassCard className="mt-10 grid overflow-hidden lg:grid-cols-2">
              <div className="h-56 sm:h-72 lg:h-full lg:min-h-[340px]">
                <Preview p={featured} />
              </div>
              <div className="flex flex-col justify-center p-6 sm:p-9">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700">
                    <Star size={12} /> Featured
                  </span>
                  {featured.badge && <Badge text={featured.badge} />}
                </div>
                <p className="mt-4 text-sm font-medium text-indigo-600">{featured.category}</p>
                <h3 className="font-display mt-1 text-3xl font-bold text-slate-900 sm:text-4xl">{featured.name}</h3>
                <p className="mt-3 text-base leading-relaxed text-slate-600">{featured.description}</p>
                <div className="mt-5">
                  <Chips stack={featured.stack} />
                </div>
                {featured.link && (
                  <div className="mt-7">
                    <VisitLink href={featured.link} label="Visit Scorler" />
                  </div>
                )}
              </div>
            </GlassCard>
          </Reveal>
        )}

        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 90}>
              <GlassCard className="flex h-full flex-col">
                <div className="h-44">
                  <Preview p={p} />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-medium text-indigo-600">{p.category}</p>
                    {p.badge && <Badge text={p.badge} />}
                  </div>
                  <h3 className="font-display mt-2 text-xl font-semibold text-slate-900">{p.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{p.description}</p>
                  <div className="mt-4">
                    <Chips stack={p.stack} />
                  </div>
                  {p.link && (
                    <div className="mt-auto pt-6">
                      <VisitLink href={p.link} label="Visit website" />
                    </div>
                  )}
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
