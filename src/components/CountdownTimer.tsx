"use client";

import { useState, useEffect, useCallback, useRef } from "react";

/* ─── Target: 26 January 2027 midnight IST ─────────────────── */
const TARGET_DATE = new Date("2027-01-26T00:00:00+05:30");

interface TimeLeft {
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  total: number;
}

function calcTimeLeft(): TimeLeft {
  const now = new Date();
  const diff = TARGET_DATE.getTime() - now.getTime();

  if (diff <= 0) {
    return { months: 0, days: 0, hours: 0, minutes: 0, seconds: 0, total: 0 };
  }

  let months =
    (TARGET_DATE.getFullYear() - now.getFullYear()) * 12 +
    (TARGET_DATE.getMonth() - now.getMonth());

  const futureFromMonths = new Date(now);
  futureFromMonths.setMonth(futureFromMonths.getMonth() + months);

  if (futureFromMonths.getTime() > TARGET_DATE.getTime()) {
    months -= 1;
    futureFromMonths.setMonth(now.getMonth() + months);
  }

  const remaining = TARGET_DATE.getTime() - futureFromMonths.getTime();
  const days = Math.floor(remaining / (1000 * 60 * 60 * 24));
  const hours = Math.floor(
    (remaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
  );
  const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((remaining % (1000 * 60)) / 1000);

  return { months, days, hours, minutes, seconds, total: diff };
}

function pad(n: number): string {
  return n.toString().padStart(2, "0");
}

/* ───────────────────────────────────────────────────
   FlipCard — single digit with 3D flip
   ─────────────────────────────────────────────────── */
function FlipCard({ value }: { value: string }) {
  const [current, setCurrent] = useState(value);
  const [previous, setPrevious] = useState(value);
  const [flipping, setFlipping] = useState(false);
  const isFirst = useRef(true);

  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false;
      setCurrent(value);
      setPrevious(value);
      return;
    }
    if (value !== current) {
      setPrevious(current);
      setFlipping(true);
      const t = setTimeout(() => {
        setCurrent(value);
        setFlipping(false);
      }, 650);
      return () => clearTimeout(t);
    }
  }, [value]); // eslint-disable-line react-hooks/exhaustive-deps

  const digitCls =
    "timer-digit text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white select-none";

  return (
    <div className="flip-card relative w-[30px] h-[42px] sm:w-[42px] sm:h-[58px] md:w-[56px] md:h-[76px] lg:w-[68px] lg:h-[92px]">
      {/* Static top — NEW value behind */}
      <div className="top-half">
        <div className={`digit ${digitCls}`}>
          {flipping ? previous : current}
        </div>
      </div>

      {/* Static bottom — NEW value */}
      <div className="bottom-half">
        <div className={`digit ${digitCls}`}>{current}</div>
      </div>

      {/* Animated flaps */}
      {flipping && (
        <>
          <div className="flap-top" key={`t-${previous}-${value}`}>
            <div className={`digit ${digitCls}`}>{previous}</div>
          </div>
          <div className="flap-bottom" key={`b-${previous}-${value}`}>
            <div className={`digit ${digitCls}`}>{current}</div>
          </div>
        </>
      )}

      {/* Center divider */}
      <div className="absolute left-0 right-0 top-1/2 h-[1px] sm:h-[1.5px] bg-black/70 z-10 pointer-events-none" />

      {/* Card border */}
      <div className="absolute inset-0 rounded-lg sm:rounded-[10px] border border-white/[0.04] pointer-events-none z-10" />
    </div>
  );
}

/* ───────────────────────────────────────────────────
   TimerUnit — two digits + label
   ─────────────────────────────────────────────────── */
function TimerUnit({
  value,
  label,
  delay,
}: {
  value: string;
  label: string;
  delay: string;
}) {
  return (
    <div className={`animate-fade-in-up ${delay}`}>
      <div className="flex gap-[3px] sm:gap-[4px] md:gap-[5px]">
        <FlipCard value={value[0]} />
        <FlipCard value={value[1]} />
      </div>
      <p className="text-[#444] text-[7px] sm:text-[9px] md:text-[11px] font-bold uppercase tracking-[0.15em] sm:tracking-[0.2em] text-center mt-1.5 sm:mt-2 md:mt-3">
        {label}
      </p>
    </div>
  );
}

/* ───────────────────────────────────────────────────
   Colon — matches digit card height
   ─────────────────────────────────────────────────── */
function Colon() {
  return (
    <div className="flex flex-col items-center justify-center gap-1 sm:gap-1.5 md:gap-2 h-[42px] sm:h-[58px] md:h-[76px] lg:h-[92px]">
      <div className="w-[3px] h-[3px] sm:w-[5px] sm:h-[5px] md:w-1.5 md:h-1.5 rounded-full bg-brand-500/50" />
      <div className="w-[3px] h-[3px] sm:w-[5px] sm:h-[5px] md:w-1.5 md:h-1.5 rounded-full bg-brand-500/50" />
    </div>
  );
}

/* ───────────────────────────────────────────────────
   Main Countdown
   ─────────────────────────────────────────────────── */
export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);
  const [mounted, setMounted] = useState(false);

  const update = useCallback(() => {
    setTimeLeft(calcTimeLeft());
  }, []);

  useEffect(() => {
    update();
    setMounted(true);
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [update]);

  if (!mounted || !timeLeft) {
    const labels = ["Months", "Days", "Hours", "Minutes", "Seconds"];
    return (
      <div className="flex items-start justify-center gap-1 sm:gap-2 md:gap-3">
        {labels.map((l, i) => (
          <div key={i} className="flex items-start gap-1 sm:gap-2 md:gap-3">
            <TimerUnit value="--" label={l} delay="" />
            {i < labels.length - 1 && <Colon />}
          </div>
        ))}
      </div>
    );
  }

  if (timeLeft.total <= 0) {
    return (
      <div className="animate-fade-in-up text-center">
        <div className="text-4xl sm:text-6xl md:text-8xl font-black text-brand-500 tracking-tighter">
          WE&apos;RE LIVE
        </div>
        <p className="mt-3 text-[#666] text-sm sm:text-lg">26 January 2027</p>
      </div>
    );
  }

  const blocks = [
    { value: pad(timeLeft.months), label: "Months", delay: "delay-100" },
    { value: pad(timeLeft.days), label: "Days", delay: "delay-200" },
    { value: pad(timeLeft.hours), label: "Hours", delay: "delay-300" },
    { value: pad(timeLeft.minutes), label: "Minutes", delay: "delay-400" },
    { value: pad(timeLeft.seconds), label: "Seconds", delay: "delay-500" },
  ];

  return (
    <div className="flex items-start justify-center gap-1 sm:gap-1.5 md:gap-2.5 lg:gap-3">
      {blocks.map((b, i) => (
        <div
          key={i}
          className="flex items-start gap-1 sm:gap-1.5 md:gap-2.5 lg:gap-3"
        >
          <TimerUnit value={b.value} label={b.label} delay={b.delay} />
          {i < blocks.length - 1 && <Colon />}
        </div>
      ))}
    </div>
  );
}
