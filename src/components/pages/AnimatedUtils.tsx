"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function AnimatedCounter({
  target,
  suffix = "",
  prefix = "",
  duration = 2,
}: {
  target: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const step = target / (duration * 60);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [target, duration]);

  return (
    <span className="font-display font-black tabular-nums">
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export function CountdownTimer({ hours = 23, minutes = 59, seconds = 59 }: { hours?: number; minutes?: number; seconds?: number }) {
  const [time, setTime] = useState({ h: hours, m: minutes, s: seconds });

  useEffect(() => {
    const interval = setInterval(() => {
      setTime((prev) => {
        let { h, m, s } = prev;
        s--;
        if (s < 0) { s = 59; m--; }
        if (m < 0) { m = 59; h--; }
        if (h < 0) { h = 23; m = 59; s = 59; }
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="flex gap-2">
      {[
        { val: pad(time.h), label: "Hrs" },
        { val: pad(time.m), label: "Min" },
        { val: pad(time.s), label: "Sec" },
      ].map((unit) => (
        <div key={unit.label} className="flex flex-col items-center rounded-xl border border-border bg-surface-card px-3 py-2">
          <motion.span
            key={unit.val}
            initial={{ scale: 1.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="font-display text-2xl font-black text-neon"
          >
            {unit.val}
          </motion.span>
          <span className="text-[9px] font-bold uppercase text-muted">{unit.label}</span>
        </div>
      ))}
    </div>
  );
}

export function PulseOrb({ color = "bg-neon" }: { color?: string }) {
  return (
    <span className="relative flex h-3 w-3">
      <span className={`absolute inline-flex h-full w-full animate-ping rounded-full ${color} opacity-40`} />
      <span className={`relative inline-flex h-3 w-3 rounded-full ${color}`} />
    </span>
  );
}
