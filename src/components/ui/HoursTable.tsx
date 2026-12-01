"use client";

import { useEffect, useState } from "react";
import { site } from "@/config/site";
import { formatTime12, nairobiNow } from "@/lib/hours";

/** Opening-hours table with today highlighted (Nairobi day).
    "Today" is computed on the client to avoid unstable new Date() at build. */
export function HoursTable() {
  const [today, setToday] = useState<string | null>(null);
  useEffect(() => {
    const t = setTimeout(() => setToday(nairobiNow().weekday), 0);
    return () => clearTimeout(t);
  }, []);

  return (
    <table className="w-full border-collapse text-left">
      <thead>
        <tr className="border-b-2 border-brand-900/20">
          <th scope="col" className="py-2 pr-4 font-semibold">Day</th>
          <th scope="col" className="py-2 font-semibold">Hours</th>
        </tr>
      </thead>
      <tbody>
        {site.hours.map((h) => {
          const isToday = h.day === today;
          return (
            <tr
              key={h.day}
              className={`border-b border-brand-900/10 ${isToday ? "bg-sea-100 font-semibold" : ""}`}
            >
              <td className="py-2.5 pr-4">
                {h.day}
                {isToday && <span className="ml-2 text-xs font-bold uppercase tracking-wide text-brand-700">Today</span>}
              </td>
              <td className="py-2.5">
                {h.open && h.close ? `${formatTime12(h.open)} – ${formatTime12(h.close)}` : "Closed"}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
