"use client";
import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { categories, projects, type Project } from "@/data/portfolio";
import Reveal from "./Reveal";
import GlassCard from "./GlassCard";
import { SectionHead } from "./About";

export default function Projects() {
  const [filter, setFilter] = useState<(typeof categories)[number]>("All");
  const [active, setActive] = useState<Project | null>(null);

  const list = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.categories.includes(filter))),
    [filter]
  );

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active]);

  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24">
      <SectionHead eyebrow="04 · projects" title="Featured engineering work" sub="Filter by category, then open any project for the technical breakdown." />

      <Reveal delay={80}>
        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`font-tech rounded-full border px-4 py-2 text-xs transition ${
                filter === c
                  ? "border-cyan-300/50 bg-cyan-300/15 text-cyan-200"
                  : "border-white/10 bg-white/[0.03] text-slate-400 hover:text-white"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </Reveal>

      <div key={filter} className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {list.map((p, i) => (
          <div key={p.id} className="pop" style={{ animationDelay: `${i * 60}ms` }}>
            <GlassCard
              className="group h-full cursor-pointer p-6 hover:-translate-y-1"
              onClick={() => setActive(p)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && setActive(p)}
            >
              <div className={`pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-gradient-to-br ${p.accent} blur-3xl`} />
              <div className="relative flex h-full flex-col">
                <div className="flex items-start justify-between">
                  <span className="font-tech text-[11px] text-slate-500">{String(projects.indexOf(p) + 1).padStart(2, "0")}</span>
                  {p.badge && (
                    <span className="font-tech rounded-full border border-cyan-300/30 bg-cyan-300/10 px-2.5 py-0.5 text-[10.5px] text-cyan-200">
                      {p.badge}
                    </span>
                  )}
                </div>
                <h3 className="font-display mt-4 text-xl font-semibold text-white">{p.name}</h3>
                <p className="mt-1 text-sm text-slate-400">{p.tagline}</p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {p.stack.slice(0, 4).map((t) => (
                    <span key={t} className="font-tech rounded-md bg-white/[0.05] px-2 py-1 text-[10.5px] text-slate-300">
                      {t}
                    </span>
                  ))}
                  {p.stack.length > 4 && (
                    <span className="font-tech rounded-md px-2 py-1 text-[10.5px] text-slate-500">+{p.stack.length - 4}</span>
                  )}
                </div>
                <div className="font-tech mt-auto flex items-center gap-1 pt-6 text-xs text-cyan-300 transition group-hover:gap-2">
                  Technical details <ArrowUpRight size={14} />
                </div>
              </div>
            </GlassCard>
          </div>
        ))}
      </div>

      {active && (
        <div
          className="fixed inset-0 z-[80] grid place-items-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setActive(null)}
          role="dialog"
          aria-modal="true"
          aria-label={active.name}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="glass pop relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-[#0b1120]/90 p-7 sm:p-9"
          >
            <div className={`pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-gradient-to-br ${active.accent} blur-3xl`} />
            <button
              onClick={() => setActive(null)}
              aria-label="Close"
              className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-white/10 text-slate-300 hover:text-white"
            >
              <X size={17} />
            </button>

            <div className="relative">
              <p className="font-tech text-xs text-cyan-300">{active.role}</p>
              <h3 className="font-display mt-2 text-3xl font-bold text-white">{active.name}</h3>
              <p className="mt-1 text-slate-400">{active.tagline}</p>

              <p className="mt-6 leading-relaxed text-slate-300">{active.description}</p>

              <h4 className="font-tech mt-7 text-[11px] uppercase tracking-widest text-cyan-300/80">Architecture highlights</h4>
              <ul className="mt-3 space-y-2.5">
                {active.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-[15px] text-slate-300">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300/70" />
                    {h}
                  </li>
                ))}
              </ul>

              <h4 className="font-tech mt-7 text-[11px] uppercase tracking-widest text-cyan-300/80">Tech stack</h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {active.stack.map((t) => (
                  <span key={t} className="font-tech rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-slate-200">
                    {t}
                  </span>
                ))}
              </div>

              {active.link && (
                <a
                  href={active.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-indigo-400 px-5 py-2.5 text-sm font-semibold text-[#060913]"
                >
                  Visit live site <ArrowUpRight size={16} />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
