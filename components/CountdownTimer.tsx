'use client';

import { useEffect, useState } from 'react';
import { Sparkles, CheckCircle2 } from 'lucide-react';

// Event window in IST (+05:30)
const EVENT_START_MS = new Date('2026-12-24T12:00:00+05:30').getTime();
const EVENT_END_MS = new Date('2026-12-27T22:00:00+05:30').getTime();

type EventPhase = 'upcoming' | 'live' | 'completed';

interface TimeLeft {
  days: number;
  hours: number;
  mins: number;
  secs: number;
  phase: EventPhase;
}

function calculateTimeLeft(nowMs: number): TimeLeft {
  if (nowMs >= EVENT_END_MS) {
    return { days: 0, hours: 0, mins: 0, secs: 0, phase: 'completed' };
  }
  if (nowMs >= EVENT_START_MS) {
    return { days: 0, hours: 0, mins: 0, secs: 0, phase: 'live' };
  }

  const diff = Math.max(0, EVENT_START_MS - nowMs);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  return { days, hours, mins, secs, phase: 'upcoming' };
}

function padTwo(value: number): string {
  return String(value).padStart(2, '0');
}

export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const tick = () => setTimeLeft(calculateTimeLeft(Date.now()));
    const initialTimer = window.setTimeout(tick, 0);
    const interval = window.setInterval(tick, 1000);
    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(interval);
    };
  }, []);

  if (timeLeft && timeLeft.phase === 'live') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="mx-auto inline-flex items-center gap-2.5 rounded-xl border-2 border-[#D8B36A] bg-[#123E2C]/95 px-5 py-3 text-[#FFF9EC] shadow-[0_8px_24px_rgba(25,0,2,0.5)]"
      >
        <Sparkles className="w-5 h-5 text-[#F3D89B] shrink-0" />
        <span className="font-serif-festive text-base sm:text-lg font-bold tracking-wide text-[#FFF2D9]">
          The Christmas Carnival is Live Now at Felix Plaza!
        </span>
      </div>
    );
  }

  if (timeLeft && timeLeft.phase === 'completed') {
    return (
      <div
        role="status"
        className="mx-auto inline-flex items-center gap-2.5 rounded-xl border-2 border-[#D8B36A] bg-[#590609]/95 px-5 py-3 text-[#FFF2D9] shadow-[0_8px_24px_rgba(25,0,2,0.5)]"
      >
        <CheckCircle2 className="w-5 h-5 text-[#D8B36A] shrink-0" />
        <span className="font-serif-festive text-sm sm:text-base font-semibold">
          Thank you for celebrating Christmas Carnival 2026 with Felix Plaza!
        </span>
      </div>
    );
  }

  const units = [
    { label: 'DAYS', value: timeLeft ? padTwo(timeLeft.days) : '--' },
    { label: 'HOURS', value: timeLeft ? padTwo(timeLeft.hours) : '--' },
    { label: 'MINS', value: timeLeft ? padTwo(timeLeft.mins) : '--' },
    { label: 'SECS', value: timeLeft ? padTwo(timeLeft.secs) : '--' },
  ];

  return (
    <div
      aria-label="Countdown to Felix Plaza Christmas Carnival"
      className="mx-auto grid grid-cols-4 gap-2 sm:gap-3.5 max-w-[336px] sm:max-w-[400px]"
    >
      {units.map((unit) => (
        <div
          key={unit.label}
          className="knit-cream-surface relative flex flex-col items-center justify-center rounded-xl border-2 border-[#D8B36A] px-2 py-2.5 sm:px-3 sm:py-3.5 shadow-[0_8px_20px_rgba(32,2,4,0.45),inset_0_0_0_1px_rgba(255,255,255,0.65)]"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-1 rounded-lg border border-dashed border-[#C79C52]/55"
          />
          <span className="font-serif-festive tabular-nums text-[1.65rem] sm:text-[2rem] font-extrabold leading-none text-[#8B0B12] drop-shadow-[0_1px_0_rgba(255,255,255,0.7)]">
            {unit.value}
          </span>
          <span className="mt-1.5 font-sans-body text-[9.5px] sm:text-[10px] font-bold tracking-[0.12em] sm:tracking-[0.14em] text-[#5B2E1E]">
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  );
}
