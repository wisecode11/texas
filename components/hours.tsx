"use client";

import { useEffect, useState } from "react";

const days = [
  { label: "Mon - Fri", text: "9:00 a.m. to 6:00 p.m.", days: [1, 2, 3, 4, 5], close: 18 },
  { label: "Sat", text: "9:00 a.m. to 3:00 p.m.", days: [6], close: 15 },
  { label: "Sun", text: "9:00 a.m. to 1:00 p.m.", days: [0], close: 13 },
];

/** The time at the store (New Jersey), once the page is running in a browser. */
function useStoreTime() {
  const [now, setNow] = useState<Date>();
  useEffect(() => {
    const tick = () => setNow(new Date(new Date().toLocaleString("en-US", { timeZone: "America/New_York" })));
    const t = setTimeout(tick);
    const i = setInterval(tick, 30_000);
    return () => { clearTimeout(t); clearInterval(i); };
  }, []);
  return now;
}

/** Store hours, with today's row lit up in store time. */
export function Hours({ className = "" }: { className?: string }) {
  const today = useStoreTime()?.getDay();
  return (
    <dl className={className}>
      {days.map((d) => {
        const on = today !== undefined && d.days.includes(today);
        return (
          <div key={d.label} className={`flex items-center justify-between gap-3 border-b border-current/15 py-3 last:border-0 ${on ? "font-semibold" : ""}`}>
            <dt className="flex items-center gap-2 whitespace-nowrap">
              {d.label}
              {on && <span className="bg-gold px-2.5 py-0.5 text-[13px] text-deep">Today</span>}
            </dt>
            <dd className="whitespace-nowrap">{d.text}</dd>
          </div>
        );
      })}
    </dl>
  );
}

/** Whether the store is open right now, from the hours above. */
export function OpenNow({ className = "" }: { className?: string }) {
  const now = useStoreTime();
  const d = now && days.find((x) => x.days.includes(now.getDay()))!;
  const open = !!now && now.getHours() >= 9 && now.getHours() < d!.close;
  return (
    <div className={className}>
      <p className="flex items-center gap-2.5 font-semibold">
        <span className="relative flex size-2.5">
          {open && <span className="absolute inset-0 animate-[pulse-ring_1.8s_ease-out_infinite] rounded-full bg-[#1fa463]" />}
          <span className={`relative size-2.5 rounded-full ${open ? "bg-[#1fa463]" : now ? "bg-[#c8503f]" : "bg-slate"}`} />
        </span>
        {now ? (open ? "Open now" : "Closed now") : "Our Store Hours"}
      </p>
      <p className="mt-1 text-[15px] text-slate">{d ? `${d.label}: ${d.text}` : "Mon - Fri: 9:00 a.m. to 6:00 p.m."}</p>
    </div>
  );
}

const fmt = (h: number) => `${h > 12 ? h - 12 : h}:00 ${h >= 12 ? "p.m." : "a.m."}`;
const dayName = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/** The store's state right now, worked out from the hours above: open until when, or when it opens next. */
export function StoreStatus({ className = "", compact }: { className?: string; compact?: boolean }) {
  const now = useStoreTime();
  if (!now) return <p className={className}>Mon - Fri: 9:00 a.m. to 6:00 p.m.</p>;
  const today = days.find((x) => x.days.includes(now.getDay()))!;
  const h = now.getHours() + now.getMinutes() / 60;
  const open = h >= 9 && h < today.close;
  const time = now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  let line: string;
  if (open) line = `Open now · closes at ${fmt(today.close)}`;
  else if (h < 9) line = "Closed now · opens today at 9:00 a.m.";
  else line = `Closed now · opens ${now.getDay() === 6 ? "Sunday" : "tomorrow"} at 9:00 a.m.`;
  const dot = (
    <span className="relative flex size-2.5 shrink-0">
      {open && <span className="absolute inset-0 animate-[pulse-ring_1.8s_ease-out_infinite] rounded-full bg-[#1fa463]" />}
      <span className={`relative size-2.5 rounded-full ${open ? "bg-[#1fa463]" : "bg-[#c8503f]"}`} />
    </span>
  );
  if (compact) return <p className={`flex items-center gap-2.5 text-[14px] font-semibold ${className}`}>{dot}{line}</p>;
  return (
    <div className={className}>
      <p className="text-[14px] font-semibold tracking-[0.14em] text-slate uppercase">{dayName[now.getDay()]} · {time} in Old Bridge</p>
      <p className="mt-2 flex items-center gap-3 text-[clamp(1.2rem,1.7vw,1.6rem)] font-semibold tracking-[-0.02em]">
        <span className="relative flex size-3">
          {open && <span className="absolute inset-0 animate-[pulse-ring_1.8s_ease-out_infinite] rounded-full bg-[#1fa463]" />}
          <span className={`relative size-3 rounded-full ${open ? "bg-[#1fa463]" : "bg-[#c8503f]"}`} />
        </span>
        {line}
      </p>
    </div>
  );
}
