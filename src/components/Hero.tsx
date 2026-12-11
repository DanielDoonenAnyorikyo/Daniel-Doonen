"use client";
import { useEffect, useState } from "react";
import { ArrowRight, MapPin, Mail } from "lucide-react";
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
  const typed = useTypewriter(profile.roles);

  return (
    <section id="top" className="relative mx-auto flex min-h-screen max-w-6xl items-center px-5 pb-16 pt-32">
      <div className="grid w-full items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <Reveal>
            <span className="font-tech inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs text-slate-300 backdrop-blur">
              <MapPin size={13} className="text-cyan-300" /> {profile.location}
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="font-display mt-6 text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl">
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-indigo-300 to-violet-300 bg-clip-text text-transparent">
                Doonen Daniel
              </span>
              .
              <br />
              I architect &amp; ship <span className="text-slate-300">scalable software.</span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="font-tech mt-5 h-7 text-base text-cyan-300 sm:text-lg">
              {"> "}
              {typed}
              <span className="caret ml-0.5 inline-block h-5 w-[2px] translate-y-1 bg-cyan-300" />
            </p>
          </Reveal>

          <Reveal delay={240}>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-400">{profile.summary}</p>
          </Reveal>

          <Reveal delay={320}>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-indigo-400 px-6 py-3 text-sm font-semibold text-[#060913] shadow-[0_0_40px_-8px_rgba(34,211,238,0.6)] transition hover:scale-[1.03]"
              >
                View My Work
                <ArrowRight size={16} className="transition group-hover:translate-x-1" />
              </a>
              <a
                href="#contact"
                className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white"
              >
                <Mail size={16} /> Get In Touch
              </a>
            </div>
          </Reveal>

          <Reveal delay={400}>
            <dl className="mt-12 grid max-w-xl grid-cols-3 gap-3">
              {stats.map((s) => (
                <div key={s.label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-xl">
                  <dt className="font-display text-lg font-bold leading-tight text-white sm:text-xl">{s.value}</dt>
                  <dd className="font-tech mt-1 text-[11px] text-slate-400">{s.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* Terminal card */}
        <Reveal delay={200} className="hidden lg:block">
          <div className="float relative">
            <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-cyan-400/20 via-indigo-500/20 to-transparent blur-3xl" />
            <div className="glass relative rounded-2xl bg-[#0b1120]/60">
              <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
                <span className="h-3 w-3 rounded-full bg-rose-400/80" />
                <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
                <span className="font-tech ml-3 text-xs text-slate-500">architect.ts</span>
              </div>
              <pre className="font-tech overflow-x-auto p-5 text-[13px] leading-7 text-slate-300">
                <code>
                  <span className="text-violet-300">const</span> <span className="text-cyan-300">daniel</span> = {"{"}
                  {"\n  "}role: <span className="text-emerald-300">&quot;Full-Stack Architect&quot;</span>,
                  {"\n  "}stack: [<span className="text-emerald-300">&quot;Next.js&quot;</span>, <span className="text-emerald-300">&quot;Django&quot;</span>, <span className="text-emerald-300">&quot;Node&quot;</span>],
                  {"\n  "}focus: [
                  {"\n    "}<span className="text-emerald-300">&quot;multi-tenancy&quot;</span>,
                  {"\n    "}<span className="text-emerald-300">&quot;security&quot;</span>,
                  {"\n    "}<span className="text-emerald-300">&quot;ai-automation&quot;</span>,
                  {"\n  "}],
                  {"\n  "}yearsShipping: <span className="text-amber-300">4</span>,
                  {"\n  "}remote: <span className="text-amber-300">true</span>,
                  {"\n  "}status: <span className="text-emerald-300">&quot;open to work&quot;</span>,
                  {"\n"}
                  {"}"};
                </code>
              </pre>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
