"use client";
import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { experience } from "@/data/portfolio";
import Reveal from "./Reveal";
import GlassCard from "./GlassCard";
import { SectionHead } from "./About";

export default function Experience() {
  const [open, setOpen] = useState(0);

  return (
    <section id="experience" className="scroll-mt-20">
      <div className="mx-auto max-w-4xl px-5 py-20 sm:py-24">
        <SectionHead eyebrow="Experience" title="Where I've worked" sub="Tap a role to see what I did." />

        <div className="relative mt-10 pl-8 sm:pl-10">
          <div className="absolute bottom-2 left-[11px] top-2 w-px bg-gradient-to-b from-indigo-400 via-cyan-300 to-transparent sm:left-[15px]" />

          {experience.map((r, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={r.title + r.company} delay={i * 50} className="relative mb-4">
                <span
                  className={`absolute -left-8 top-6 grid h-[23px] w-[23px] place-items-center rounded-full border-2 sm:-left-10 sm:h-[31px] sm:w-[31px] ${
                    isOpen ? "border-indigo-500 bg-indigo-100" : "border-slate-300 bg-white"
                  }`}
                >
                  <span className={`h-2 w-2 rounded-full ${isOpen ? "pulse-dot bg-indigo-500" : "bg-slate-400"}`} />
                </span>

                <GlassCard className={isOpen ? "!border-indigo-300" : ""}>
                  <button
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex w-full items-start justify-between gap-4 p-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <div className="min-w-0">
                      {r.period && <p className="text-xs font-semibold text-indigo-600">{r.period}</p>}
                      <h3 className="font-display mt-1 text-base font-semibold leading-snug text-slate-900 sm:text-lg">{r.title}</h3>
                      <p className="text-sm font-medium text-slate-500">{r.company}</p>
                    </div>
                    <ChevronDown
                      size={20}
                      className={`mt-2 shrink-0 text-slate-400 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-500 ease-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                  >
                    <div className="overflow-hidden">
                      {r.intro && <p className="px-5 pb-3 text-[15px] italic text-slate-500">{r.intro}</p>}
                      <ul className="space-y-2.5 px-5 pb-5 text-[15px] leading-relaxed text-slate-600">
                        {r.points.map((p) => (
                          <li key={p} className="flex gap-3">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                            {p}
                          </li>
                        ))}
                      </ul>

                      {r.featured && (
                        <div className="mx-5 mb-5 rounded-xl border border-indigo-100 bg-indigo-50 p-4">
                          <p className="text-sm font-semibold text-indigo-700">{r.featured.name}</p>
                          <p className="mt-1 text-sm leading-relaxed text-slate-600">{r.featured.text}</p>
                          <a
                            href={r.featured.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-800"
                          >
                            scorler.com <ArrowUpRight size={14} />
                          </a>
                        </div>
                      )}

                      {r.link && (
                        <a
                          href={r.link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mx-5 mb-5 inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-800"
                        >
                          {r.link.label} <ArrowUpRight size={14} />
                        </a>
                      )}
                    </div>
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
