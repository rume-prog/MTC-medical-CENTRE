import { NextResponse } from "next/server";
import { Resend } from "resend";
import { site } from "@/config/site";
import { validateBooking, type BookingInput } from "@/lib/validation";
import { isPastDate, slotsForDate } from "@/lib/hours";
import { formatDateLong, formatTime12 } from "@/lib/hours";

/* Simple in-memory rate limit: max 5 submissions per IP per 10 minutes.
   Suitable for a low-traffic brochure site; swap for Redis/Upstash at scale. */
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (list.length >= RATE_LIMIT_MAX) {
    hits.set(ip, list);
    return true;
  }
  list.push(now);
  hits.set(ip, list);
  return false;
}

function clientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip") ?? "unknown";
}

export async function POST(req: Request) {
  let body: BookingInput;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot — bots fill hidden fields; silently accept and drop
  if (body.website && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const ip = clientIp(req);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: `Too many requests. Please call us on ${site.phoneDisplay} instead.` },
      { status: 429 },
    );
  }

  const serviceNames = site.services.filter((s) => s.bookable).map((s) => s.name);
  const errors = validateBooking(
    body,
    serviceNames,
    [...site.booking.visitTypes],
    isPastDate,
    (iso, hhmm) => slotsForDate(iso).some((s) => s.value === hhmm && !s.disabled),
  );

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      { error: "Please check the form and try again.", fields: errors },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.BOOKING_TO_EMAIL;
  const from = process.env.BOOKING_FROM_EMAIL ?? "MTC Medical Centre <booking@mtcmedical.co.ke>";

  if (!apiKey || !to) {
    // Missing env config — log server-side, tell user to call
    console.error("Booking email not configured: RESEND_API_KEY or BOOKING_TO_EMAIL missing");
    return NextResponse.json(
      { error: `Our online booking is temporarily unavailable. Please call us on ${site.phoneDisplay} or WhatsApp us instead.` },
      { status: 503 },
    );
  }

  const resend = new Resend(apiKey);

  const lines = [
    "New test booking request — MTC Medical Centre",
    "",
    `Name: ${body.name}`,
    `Phone: ${body.phone}`,
    body.email ? `Email: ${body.email}` : null,
    `Service: ${body.service}`,
    `Type of visit: ${body.visitType}`,
    `Preferred date: ${formatDateLong(body.date)} (${body.date})`,
    `Preferred time: ${formatTime12(body.time)}`,
    body.hasRequestForm ? "Has doctor's request form: Yes" : null,
    body.note ? `Note: ${body.note}` : null,
    "",
    "—",
    "Submitted via website booking form.",
  ].filter(Boolean);

  try {
    await resend.emails.send({
      from,
      to: [to],
      subject: `New booking request — ${body.service} — ${body.name}`,
      text: lines.join("\n"),
    });
  } catch (err) {
    console.error("Resend error:", err);
    return NextResponse.json(
      { error: `We could not send your request right now. Please call us on ${site.phoneDisplay} or try WhatsApp.` },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
