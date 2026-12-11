Contact.tsx"use client";
import { FormEvent, useState } from "react";
import { Check, Copy, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { profile } from "@/data/portfolio";
import Reveal from "./Reveal";
import GlassCard from "./GlassCard";
import { SectionHead } from "./About";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  const input =
    "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-cyan-300/50 focus:bg-white/[0.06]";

  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24">
      <SectionHead eyebrow="05 · contact" title="Let's build something solid." sub={profile.availability + "."} />

      <div className="mt-10 grid gap-5 lg:grid-cols-5">
        <Reveal className="lg:col-span-2">
          <GlassCard className="h-full space-y-3 p-6">
            <button
              onClick={copyEmail}
              className="group flex w-full items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-left transition hover:border-cyan-300/40"
            >
              <span className="min-w-0">
                <span className="font-tech block text-[11px] text-slate-500">Email · click to copy</span>
                <span className="block truncate text-sm text-white">{profile.email}</span>
              </span>
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-cyan-300/10 text-cyan-300">
                {copied ? <Check size={16} /> : <Copy size={16} />}
              </span>
            </button>

            <a
              href={profile.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 rounded-xl border border-emerald-400/20 bg-emerald-400/[0.06] p-4 transition hover:border-emerald-400/50"
            >
              <span>
                <span className="font-tech block text-[11px] text-emerald-300/70">WhatsApp</span>
                <span className="block text-sm text-white">{profile.phone}</span>
              </span>
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-emerald-400/15 text-emerald-300">
                <MessageCircle size={16} />
              </span>
            </a>

            <a
              href={`tel:${profile.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm text-slate-300 transition hover:border-white/25"
            >
              <Phone size={16} className="text-slate-400" /> Call directly
            </a>

            <div className="flex items-center gap-3 p-2 text-sm text-slate-400">
              <MapPin size={16} className="text-slate-500" /> {profile.location}
            </div>

            <a
              href={profile.scorler}
              target="_blank"
              rel="noopener noreferrer"
              className="font-tech block pt-2 text-xs text-cyan-300 hover:underline"
            >
              scorler.com ↗
            </a>
          </GlassCard>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-3">
          <GlassCard className="h-full p-6 sm:p-8">
            <form onSubmit={submit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  required
                  className={input}
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
                <input
                  required
                  type="email"
                  className={input}
                  placeholder="Email address"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
              <textarea
                required
                rows={6}
                className={`${input} resize-none`}
                placeholder="Tell me about your project..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
              <button
                type="submit"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-indigo-400 px-6 py-3 text-sm font-semibold text-[#060913] transition hover:scale-[1.03]"
              >
                {sent ? "Opening your mail app…" : "Send Message"}
                <Send size={15} className="transition group-hover:translate-x-1" />
              </button>
              <p className="font-tech text-[11px] text-slate-500">
                Opens your email client with the message pre-filled, no data is stored.
              </p>
            </form>
          </GlassCard>
        </Reveal>
      </div>
    </section>
  );
}
