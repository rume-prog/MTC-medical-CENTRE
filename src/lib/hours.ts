import { site } from "@/config/site";

/* All time logic uses Africa/Nairobi — never the visitor's device time. */

const TZ = site.timeZone;

export interface NairobiParts {
  /** "Monday" etc. */
  weekday: string;
  /** "08" */
  hour: string;
  /** "05" */
  minute: string;
  /** "2026-12-01" */
  date: string;
}

/** Get weekday/hour/minute/date parts for "now" in Nairobi. */
export function nairobiNow(date: Date = new Date()): NairobiParts {
  const fmt = new Intl.DateTimeFormat("en-KE", {
    timeZone: TZ,
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  const out: Record<string, string> = {};
  fmt.formatToParts(date).forEach((p) => {
    out[p.type] = p.value;
  });
  return {
    weekday: out.weekday,
    hour: out.hour === "24" ? "00" : out.hour,
    minute: out.minute,
    date: `${out.year}-${out.month}-${out.day}`,
  };
}

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

export function minutesToHHMM(min: number): string {
  const h = Math.floor(min / 60);
  const m = min % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

export interface DayHours {
  day: string;
  open: string | null;
  close: string | null;
}

export function hoursForWeekday(weekday: string): DayHours | undefined {
  return site.hours.find((h) => h.day === weekday);
}

export interface OpenStatus {
  open: boolean;
  /** e.g. "Open now — closes at 8:00 PM" or "Closed — opens Monday at 8:00 AM" */
  label: string;
}

/** Live open/closed status in Nairobi time. */
export function openStatus(now: Date = new Date()): OpenStatus {
  const parts = nairobiNow(now);
  const today = hoursForWeekday(parts.weekday);
  const nowMin = parseInt(parts.hour, 10) * 60 + parseInt(parts.minute, 10);

  if (today?.open && today.close) {
    const openMin = toMinutes(today.open);
    const closeMin = toMinutes(today.close);
    if (nowMin >= openMin && nowMin < closeMin) {
      return { open: true, label: `Open now — closes at ${formatTime12(today.close)}` };
    }
    if (nowMin < openMin) {
      return { open: false, label: `Closed — opens today at ${formatTime12(today.open)}` };
    }
    const next = nextOpenDay(parts.weekday);
    if (next?.open) {
      return { open: false, label: `Closed — opens tomorrow at ${formatTime12(next.open)}` };
    }
    return { open: false, label: "Closed — opens tomorrow" };
  }

  // Today is closed — find the next open day
  const next = nextOpenDay(parts.weekday);
  if (next) {
    const isTomorrow = site.hours[(site.hours.findIndex((h) => h.day === parts.weekday) + 1) % 7]?.day === next.day;
    return {
      open: false,
      label: `Closed — opens ${isTomorrow ? "tomorrow" : next.day} at ${formatTime12(next.open!)}`,
    };
  }
  return { open: false, label: "Closed" };
}

function nextOpenDay(afterWeekday?: string): DayHours | undefined {
  const days = site.hours;
  if (!afterWeekday) {
    // Next open day after today
    const todayName = nairobiNow().weekday;
    const idx = days.findIndex((d) => d.day === todayName);
    for (let i = 1; i <= 7; i++) {
      const d = days[(idx + i) % 7];
      if (d.open) return d;
    }
    return undefined;
  }
  const idx = days.findIndex((d) => d.day === afterWeekday);
  for (let i = 1; i <= 7; i++) {
    const d = days[(idx + i) % 7];
    if (d.open) return d;
  }
  return undefined;
}

/** "08:00" → "8:00 AM" */
export function formatTime12(hhmm: string): string {
  const [h, m] = hhmm.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${suffix}`;
}

/** "2026-12-01" → "Mon, 1 Dec 2026" (parsed as a plain date, no TZ shift) */
export function formatDateLong(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export interface Slot {
  /** "HH:MM" 24-hour value submitted with the form */
  value: string;
  /** "8:00 AM" display label */
  label: string;
  disabled: boolean;
}

/**
 * Hourly slots for a given date ("YYYY-MM-DD"), based on that day's
 * opening hours. Last slot is one hour before closing. Slots already
 * passed today (Nairobi time) are disabled.
 */
export function slotsForDate(isoDate: string, now: Date = new Date()): Slot[] {
  const [y, m, d] = isoDate.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  const weekday = new Intl.DateTimeFormat("en-KE", {
    timeZone: "UTC",
    weekday: "long",
  }).format(date);
  const day = hoursForWeekday(weekday);
  if (!day?.open || !day.close) return [];

  const openMin = toMinutes(day.open);
  const closeMin = toMinutes(day.close);
  const slots: Slot[] = [];

  const isToday = isoDate === nairobiNow(now).date;
  const nowParts = isToday ? nairobiNow(now) : null;
  const nowMin = nowParts
    ? parseInt(nowParts.hour, 10) * 60 + parseInt(nowParts.minute, 10)
    : -1;

  // Last slot starts one hour before closing
  for (let t = openMin; t <= closeMin - 60; t += 60) {
    const value = minutesToHHMM(t);
    slots.push({
      value,
      label: formatTime12(value),
      disabled: isToday && t <= nowMin,
    });
  }
  return slots;
}

/** Minimum selectable date = today in Nairobi ("YYYY-MM-DD"). */
export function todayISO(): string {
  return nairobiNow().date;
}

/** Is a "YYYY-MM-DD" date in the past (Nairobi)? */
export function isPastDate(iso: string): boolean {
  return iso < todayISO();
}
