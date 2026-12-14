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
