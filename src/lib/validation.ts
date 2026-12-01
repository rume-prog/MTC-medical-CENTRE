/* Shared validation — used by the client form AND the API route. */

export interface BookingInput {
  name: string;
  phone: string;
  email?: string;
  service: string;
  visitType: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  hasRequestForm: boolean;
  consent: boolean;
  note?: string;
  /** Honeypot — must always be empty */
  website?: string;
}

export interface BookingErrors {
  name?: string;
  phone?: string;
  email?: string;
  service?: string;
  visitType?: string;
  date?: string;
  time?: string;
  consent?: string;
  form?: string;
}

const KENYAN_PHONE = /^(\+?254|0)(7|1)\d{8}$/;

export function normalisePhone(raw: string): string {
  return raw.replace(/[\s\-()]/g, "");
}

export function isValidKenyanPhone(raw: string): boolean {
  return KENYAN_PHONE.test(normalisePhone(raw));
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(raw: string): boolean {
  return EMAIL_RE.test(raw.trim());
}

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const HHMM = /^([01]\d|2[0-3]):[0-5]\d$/;

/** Validate a booking submission. `serviceNames`/`visitTypes` come from config. */
export function validateBooking(
  input: BookingInput,
  serviceNames: string[],
  visitTypes: string[],
  isPastDate: (iso: string) => boolean,
  isValidSlot: (iso: string, hhmm: string) => boolean,
): BookingErrors {
  const errors: BookingErrors = {};

  if (!input.name || input.name.trim().length < 2) {
    errors.name = "Please enter your full name.";
  }

  if (!input.phone || !isValidKenyanPhone(input.phone)) {
    errors.phone = "Enter a valid Kenyan number (07XX, 01XX or +254).";
  }

  if (input.email && input.email.trim() && !isValidEmail(input.email)) {
    errors.email = "Enter a valid email address, or leave this blank.";
  }

  if (!input.service || !serviceNames.includes(input.service)) {
    errors.service = "Please choose a service.";
  }

  if (!input.visitType || !visitTypes.includes(input.visitType)) {
    errors.visitType = "Please choose a type of visit.";
  }

  if (!input.date || !ISO_DATE.test(input.date) || isPastDate(input.date)) {
    errors.date = "Please choose a date that is not in the past.";
  }

  if (!input.time || !HHMM.test(input.time)) {
    errors.time = "Please choose a time.";
  } else if (input.date && !isPastDate(input.date) && !isValidSlot(input.date, input.time)) {
    errors.time = "That time is outside our opening hours. Please choose another.";
  }

  if (!input.consent) {
    errors.consent = "Please confirm you agree to us processing your details.";
  }

  return errors;
}
