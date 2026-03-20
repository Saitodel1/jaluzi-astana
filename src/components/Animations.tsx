"use client";
import { useEffect, useRef, useState } from "react";

export function useCounter(target: number, duration = 1500) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !started) setStarted(true); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start = Math.min(start + step, target);
      setCount(Math.round(start));
      if (start >= target) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [started, target, duration]);

  return { count, ref };
}

export function JalousieReveal({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setOpen(true), 300);
    return () => clearTimeout(timer);
  }, []);
  const slats = Array.from({ length: 12 });
  return (
    <div className="relative overflow-hidden">
      <div className="absolute inset-0 z-10 pointer-events-none flex flex-col">
        {slats.map((_, i) => (
          <div
            key={i}
            className="flex-1 origin-center transition-all"
            style={{
              background: i % 2 === 0 ? "#d4b896" : "#c9aa87",
              transform: open ? "scaleY(0)" : "scaleY(1)",
              transitionDuration: `${400 + i * 60}ms`,
              transitionDelay: `${i * 40}ms`,
              transitionTimingFunction: "cubic-bezier(0.4,0,0.2,1)",
              boxShadow: "0 1px 2px rgba(0,0,0,0.15)",
            }}
          />
        ))}
      </div>
      <div
        className="transition-opacity duration-700"
        style={{ opacity: open ? 1 : 0, transitionDelay: "600ms" }}
      >
        {children}
      </div>
    </div>
  );
}

export function RollReveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      {children}
      <div
        className="absolute left-0 right-0 top-0 z-10 pointer-events-none transition-all"
        style={{
          background: "repeating-linear-gradient(180deg,#d4b896 0px,#d4b896 14px,#c9aa87 14px,#c9aa87 16px)",
          height: visible ? "0%" : "100%",
          transitionDuration: "900ms",
          transitionTimingFunction: "cubic-bezier(0.4,0,0.2,1)",
        }}
      />
    </div>
  );
}

export function BlindCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const [hovered, setHovered] = useState(false);
  const slats = Array.from({ length: 6 });
  return (
    <div
      className={`relative overflow-hidden group ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="absolute inset-0 z-10 pointer-events-none flex flex-col opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        {slats.map((_, i) => (
          <div
            key={i}
            style={{
              flex: 1,
              background: "rgba(212,184,150,0.12)",
              borderBottom: "1px solid rgba(212,184,150,0.25)",
              transform: hovered ? "scaleY(0.35)" : "scaleY(1)",
              transitionDuration: "300ms",
              transitionDelay: `${i * 30}ms`,
              transformOrigin: i % 2 === 0 ? "top" : "bottom",
            }}
          />
        ))}
      </div>
      {children}
    </div>
  );
}
