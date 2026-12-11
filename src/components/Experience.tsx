"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { experience } from "@/data/portfolio";
import Reveal from "./Reveal";
import GlassCard from "./GlassCard";
import { SectionHead } from "./About";

export default function Experience() {
  const [open, setOpen] = useState(0);

  return (
    <section id="experience" className="mx-auto max-w-4xl scroll-mt-24 px-5 py-24">
      <SectionHead eyebrow="03 · experience" title="Roles & leadership" sub="Click a role to expand the details." />

      <div className="relative mt-12 pl-8 sm:pl-10">
        <div className="absolute bottom-2 left-[11px] top-2 w-px bg-gradient-to-b from-cyan-300/60 via-indigo-300/30 to-transparent sm:left-[15px]" />

        {experience.map((r, i) => {
          const isOpen = open === i;
          return (
            <Reveal key={r.title + r.company} delay={i * 50} className="relative mb-5">
              <span
                className={`absolute -left-8 top-6 grid h-[23px] w-[23px] place-items-center rounded-full border sm:-left-10 sm:h-[31px] sm:w-[31px] ${
                  isOpen ? "border-cyan-300 bg-cyan-300/20" : "border-white/20 bg-[#0b1120]"
                }`}
              >
                <span className={`h-2 w-2 rounded-full ${isOpen ? "bg-cyan-300 pulse-dot" : "bg-slate-500"}`} />
              </span>

              <GlassCard className={isOpen ? "border-cyan-400/30" : ""}>
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="flex w-full items-start justify-between gap-4 p-5 text-left"
                  aria-expanded={isOpen}
                >
                  <div>
                    <p className="font-tech text-[11px] text-cyan-300">{r.period}</p>
                    <h3 className="font-display mt-1 text-lg font-semibold text-white">{r.title}</h3>
                    <p className="text-sm text-slate-400">{r.company}</p>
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
                    <ul className="space-y-3 px-5 pb-6 text-[15px] leading-relaxed text-slate-300">
                      {r.points.map((p) => (
                        <li key={p} className="flex gap-3">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300/70" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </GlassCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
