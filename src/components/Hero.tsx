"use client";
import { useEffect, useState } from "react";
import { ArrowRight, Bot, CalendarCheck, CreditCard, Globe, MapPin } from "lucide-react";
import { profile, stats } from "@/data/portfolio";
import Reveal from "./Reveal";

function useTypewriter(words: string[]) {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[i % words.length];
    const delay = deleting ? 35 : text === word ? 1600 : 70;
    const t = setTimeout(() => {
      if (!deleting && text === word) return setDeleting(true);
      if (deleting && text === "") {
        setDeleting(false);
        return setI((n) => n + 1);
      }
      setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, i, words]);

  return text;
}

export default function Hero() {
  const typed = useTypewriter(profile.builds);

  return (
    <section id="top" className="relative mx-auto flex min-h-[100svh] max-w-6xl items-center px-5 pb-14 pt-28 sm:pt-32">
      <div className="grid w-full items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-600 shadow-sm">
              <MapPin size={13} className="text-indigo-500" /> {profile.location}
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="font-display mt-5 text-4xl font-bold leading-[1.08] tracking-tight text-slate-900 sm:text-6xl">
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-indigo-600 via-violet-500 to-cyan-500 bg-clip-text text-transparent">
                Doonen Daniel Anyorikyo
              </span>
            </h1>
            <p className="font-display mt-3 text-lg font-semibold text-slate-700 sm:text-2xl">{profile.title}</p>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-4 min-h-7 text-base font-medium text-indigo-600 sm:text-lg">
              I build {typed}
              <span className="caret ml-0.5 inline-block h-5 w-[2px] translate-y-1 bg-indigo-500" />
            </p>
          </Reveal>

          <Reveal delay={240}>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">{profile.summary}</p>
          </Reveal>

          <Reveal delay={320}>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href={profile.bookCall}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:scale-[1.03]"
              >
                <CalendarCheck size={17} /> Book a Call
              </a>
              <a
                href="#projects"
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3.5 text-sm font-semibold text-slate-800 shadow-sm transition hover:border-indigo-300 hover:text-indigo-700"
              >
                View My Work
                <ArrowRight size={16} className="transition group-hover:translate-x-1" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={400}>
            <dl className="mt-10 grid max-w-xl grid-cols-3 gap-2.5 sm:gap-3">
              {stats.map((s) => (
                <div key={s.label} className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4">
                  <dt className="font-display text-xl font-bold leading-tight text-indigo-700 sm:text-2xl">{s.value}</dt>
                  <dd className="mt-1 text-[11px] leading-tight text-slate-500 sm:text-xs">{s.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* Illustration: a simple app window with floating labels */}
        <Reveal delay={200}>
          <div className="float relative mx-auto w-full max-w-md px-2 py-4 sm:px-4">
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-tr from-indigo-300/40 via-cyan-200/40 to-pink-200/40 blur-2xl" />
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-indigo-500/10">
              <div className="flex items-center gap-1.5 border-b border-slate-100 bg-slate-50 px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <span className="ml-3 h-4 flex-1 rounded-full bg-slate-200/70" />
              </div>
              <div className="grid grid-cols-[3.5rem_1fr] gap-4 p-4">
                <div className="space-y-2.5">
                  <span className="block h-9 rounded-lg bg-indigo-500" />
                  <span className="block h-9 rounded-lg bg-slate-100" />
                  <span className="block h-9 rounded-lg bg-slate-100" />
                  <span className="block h-9 rounded-lg bg-slate-100" />
                </div>
                <div className="space-y-3">
                  <div className="h-5 w-2/3 rounded-md bg-slate-200" />
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl bg-gradient-to-br from-indigo-100 to-indigo-50 p-3">
                      <div className="h-2 w-8 rounded bg-indigo-300" />
                      <div className="mt-2 h-4 w-14 rounded bg-indigo-500/70" />
                    </div>
                    <div className="rounded-xl bg-gradient-to-br from-cyan-100 to-cyan-50 p-3">
                      <div className="h-2 w-8 rounded bg-cyan-300" />
                      <div className="mt-2 h-4 w-12 rounded bg-cyan-500/70" />
                    </div>
                  </div>
                  <div className="flex h-24 items-end gap-2 rounded-xl bg-slate-50 p-3">
                    {[40, 65, 50, 80, 60, 95, 75].map((h, i) => (
                      <span
                        key={i}
                        className="flex-1 rounded-t-md bg-gradient-to-t from-indigo-500 to-cyan-400"
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                  <div className="h-3 w-full rounded bg-slate-100" />
                  <div className="h-3 w-4/5 rounded bg-slate-100" />
                </div>
              </div>
            </div>

            <span className="absolute -left-1 top-10 flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-lg sm:-left-4">
              <Globe size={15} className="text-indigo-500" /> Websites
            </span>
            <span className="absolute -right-1 top-1/3 flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-lg sm:-right-4">
              <CreditCard size={15} className="text-emerald-500" /> Payments
            </span>
            <span className="absolute -left-1 bottom-8 flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-lg sm:-left-4">
              <Bot size={15} className="text-pink-500" /> Automation
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
