"use client";
import { useEffect, useState } from "react";
import { CalendarCheck, Menu, X } from "lucide-react";
import { navLinks, profile } from "@/data/portfolio";

export default function Navbar() {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    navLinks.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) io.observe(el);
    });

    const onResize = () => window.innerWidth >= 768 && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("resize", onResize);
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKey);
      io.disconnect();
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-3 z-50 flex justify-center px-3 sm:top-4 sm:px-4">
      {/* Tap outside to close (mobile) */}
      {open && (
        <button
          aria-label="Close menu"
          onClick={() => setOpen(false)}
          className="fixed inset-0 -z-10 cursor-default bg-slate-900/30 md:hidden"
        />
      )}

      <nav
        className={`glass flex w-full max-w-5xl items-center justify-between rounded-full px-3 py-2 sm:px-4 sm:py-2.5 transition-all duration-500 ${
          scrolled || open ? "bg-white shadow-lg" : ""
        }`}
      >
        <a href="#top" className="font-display flex items-center gap-2 pl-1 text-sm font-semibold tracking-tight text-slate-900">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-400 text-[11px] font-bold text-white">
            DDA
          </span>
          <span className="hidden sm:inline">Doonen Daniel Anyorikyo</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                  active === l.id ? "bg-indigo-50 text-indigo-700" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <span className="hidden items-center gap-2 rounded-full border border-emerald-300 bg-emerald-50 px-3 py-1 text-[11px] font-medium text-emerald-700 xl:flex">
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Available for Hire
          </span>
          <a
            href={profile.bookCall}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:scale-[1.03] md:inline-flex"
          >
            <CalendarCheck size={15} /> Book a Call
          </a>
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 md:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="pop fixed inset-x-3 top-[4.25rem] z-10 rounded-3xl border border-slate-200 bg-white p-3 shadow-2xl sm:inset-x-4 md:hidden">
          {navLinks.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={() => setOpen(false)}
              className={`block rounded-xl px-4 py-3 text-base font-medium ${
                active === l.id ? "bg-indigo-50 text-indigo-700" : "text-slate-700 hover:bg-slate-50"
              }`}
            >
              {l.label}
            </a>
          ))}
          <a
            href={profile.bookCall}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 px-4 py-3 text-base font-semibold text-white"
          >
            <CalendarCheck size={18} /> Book a Call
          </a>
        </div>
      )}
    </header>
  );
}
