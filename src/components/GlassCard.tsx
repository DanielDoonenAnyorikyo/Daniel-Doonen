"use client";
import { HTMLAttributes, MouseEvent } from "react";

export default function GlassCard({
  className = "",
  onMouseMove,
  children,
  ...rest
}: HTMLAttributes<HTMLDivElement>) {
  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
    onMouseMove?.(e);
  };

  return (
    <div {...rest} onMouseMove={handleMove} className={`glass spot rounded-2xl ${className}`}>
      {children}
    </div>
  );
}
