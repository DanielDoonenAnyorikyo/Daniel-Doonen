"use client";
import { FormEvent, useState } from "react";
import { CalendarCheck, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { profile } from "@/data/portfolio";
import Reveal from "./Reveal";
import GlassCard from "./GlassCard";
import { SectionHead } from "./About";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Project inquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  const input =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100";

  return (
    <section id="contact" className="scroll-mt-20 bg-gradient-to-b from-indigo-50/70 to-cyan-50/70">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
        <SectionHead eyebrow="Contact" title="Let's work together" sub="Have a project in mind? Book a call or send me a message." />

        <div className="mt-10 grid gap-5 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <div className="flex h-full flex-col gap-3 rounded-2xl bg-gradient-to-br from-indigo-600 to-cyan-500 p-6 text-white shadow-xl shadow-indigo-500/20">
              <p className="font-display text-xl font-semibold">Book a call</p>
              <p className="text-sm text-indigo-50">Tell me about your project. I reply quickly on WhatsApp.</p>

              <a
                href={profile.bookCall}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3.5 text-base font-semibold text-indigo-700 shadow-md transition hover:scale-[1.02]"
              >
                <CalendarCheck size={18} /> Book a Call on WhatsApp
              </a>

              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-3 rounded-xl bg-white/15 px-4 py-3.5 text-sm font-medium text-white transition hover:bg-white/25"
              >
                <Mail size={18} className="shrink-0" />
                <span className="min-w-0 break-all">{profile.email}</span>
              </a>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={profile.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl bg-white/15 px-3 py-3.5 text-sm font-medium text-white transition hover:bg-white/25"
                >
                  <MessageCircle size={17} /> WhatsApp
                </a>
                <a
                  href={`tel:${profile.phone.replace(/\s/g, "")}`}
                  className="flex items-center justify-center gap-2 rounded-xl bg-white/15 px-3 py-3.5 text-sm font-medium text-white transition hover:bg-white/25"
                >
                  <Phone size={17} /> Call
                </a>
              </div>

              <p className="mt-auto flex items-center gap-2 pt-2 text-sm text-indigo-50">
                <MapPin size={16} className="shrink-0" /> {profile.location}
              </p>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-3">
            <GlassCard className="h-full p-5 sm:p-8">
              <form onSubmit={submit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    required
                    className={input}
                    placeholder="Your name"
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                  <input
                    required
                    type="email"
                    className={input}
                    placeholder="Email address"
                    autoComplete="email"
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
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:scale-[1.02] sm:w-auto"
                >
                  {sent ? "Opening your mail app…" : "Send Message"}
                  <Send size={15} className="transition group-hover:translate-x-1" />
                </button>
              </form>
            </GlassCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
