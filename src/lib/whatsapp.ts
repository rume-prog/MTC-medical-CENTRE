import { site } from "@/config/site";
import { formatDateLong, formatTime12 } from "@/lib/hours";

export interface WhatsAppPayload {
  service?: string;
  visitType?: string;
  date?: string; // YYYY-MM-DD
  time?: string; // HH:MM
  name?: string;
  phone?: string;
  hasRequestForm?: boolean;
  note?: string;
}

/** Build a wa.me URL with a URL-encoded prefilled message. */
export function buildWhatsAppUrl(p: WhatsAppPayload): string {
  const hasDetails = p.service || p.date || p.time;
  const lines: string[] = [];

  if (hasDetails) {
    lines.push(`Hello ${site.name}, I would like to book a test.`);
    if (p.service) lines.push(`Service: ${p.service}`);
    if (p.visitType) lines.push(`Type of visit: ${p.visitType}`);
    if (p.date) lines.push(`Preferred date: ${formatDateLong(p.date)}`);
    if (p.time) lines.push(`Preferred time: ${formatTime12(p.time)}`);
    if (p.name) lines.push(`Name: ${p.name}`);
    if (p.phone) lines.push(`Phone: ${p.phone}`);
    if (p.hasRequestForm) lines.push("I have a doctor's request form");
    if (p.note) lines.push(`Note: ${p.note}`);
  } else {
    lines.push(`Hello, I'd like to book an appointment at ${site.name}.`);
  }

  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
}
