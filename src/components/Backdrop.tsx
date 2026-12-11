"use client";
import { useEffect, useRef, useState } from "react";

/** Ambient mesh, grid, film grain, cursor glow, and scroll progress bar. */
export default function Backdrop() {
  const glow = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (glow.current) {
        glow.current.style.transform = `translate(${e.clientX - 250}px, ${e.clientY - 250}px)`;
      }
    };
    const scroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? (window.scrollY / h) * 100 : 0);
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("scroll", scroll, { passive: true });
    scroll();
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("scroll", scroll);
    };
  }, []);

  return (
    <>
      <div className="mesh" />
      <div className="grid-bg" />
      <div className="noise" />
      <div
        ref={glow}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-0 hidden h-[500px] w-[500px] rounded-full bg-cyan-400/[0.07] blur-[110px] transition-transform duration-300 ease-out md:block"
      />
      <div className="fixed left-0 top-0 z-[70] h-[2px] w-full bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-indigo-400 via-cyan-300 to-emerald-300"
          style={{ width: `${progress}%` }}
        />
      </div>
    </>
  );
}
