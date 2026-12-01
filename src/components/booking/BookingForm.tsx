"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { site } from "@/config/site";
import { isPastDate, slotsForDate, todayISO, formatDateLong, formatTime12 } from "@/lib/hours";
import { isValidKenyanPhone, isValidEmail, normalisePhone } from "@/lib/validation";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

type Status = "idle" | "loading" | "success" | "error";

interface FieldErrors {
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

export function BookingForm() {
  const searchParams = useSearchParams();
  const preselected = searchParams.get("service") ?? "";

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState(preselected);
  const [visitType, setVisitType] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [hasRequestForm, setHasRequestForm] = useState(false);
  const [consent, setConsent] = useState(false);
  const [note, setNote] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const statusRef = useRef<HTMLDivElement>(null);

  const minDate = todayISO();
  const slots = useMemo(() => (date ? slotsForDate(date) : []), [date]);

  // Keep service in sync if the query param changes (render-time adjustment)
  const [prevPreselected, setPrevPreselected] = useState(preselected);
  if (prevPreselected !== preselected) {
    setPrevPreselected(preselected);
    if (preselected) setService(preselected);
  }

  // Reset time when date changes (render-time adjustment)
  const [prevDate, setPrevDate] = useState(date);
  if (prevDate !== date) {
    setPrevDate(date);
    setTime("");
  }

  // Announce status changes
  useEffect(() => {
    if (status !== "idle" && statusRef.current) {
      statusRef.current.focus();
    }
  }, [status]);

  function validate(): FieldErrors {
    const e: FieldErrors = {};
    if (name.trim().length < 2) e.name = "Please enter your full name.";
    if (!isValidKenyanPhone(phone)) e.phone = "Enter a valid Kenyan number (07XX, 01XX or +254).";
    if (email.trim() && !isValidEmail(email)) e.email = "Enter a valid email address, or leave this blank.";
    if (!service) e.service = "Please choose a service.";
    if (!visitType) e.visitType = "Please choose a type of visit.";
    if (!date) e.date = "Please choose a date.";
    else if (isPastDate(date)) e.date = "Please choose a date that is not in the past.";
    if (!time) e.time = "Please choose a time.";
    else if (date && !isPastDate(date) && !slotsForDate(date).some((s) => s.value === time && !s.disabled)) {
      e.time = "That time is outside our opening hours. Please choose another.";
    }
    if (!consent) e.consent = "Please confirm you agree to us processing your details.";
    return e;
  }

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) {
      setStatus("error");
      setStatusMessage("Please fix the highlighted fields and try again.");
      return;
    }

    setStatus("loading");
    setStatusMessage("Sending your request…");

    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: normalisePhone(phone),
          email: email.trim() || undefined,
          service,
          visitType,
          date,
          time,
          hasRequestForm,
          consent,
          note: note.trim() || undefined,
          website, // honeypot
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setStatus("error");
        setStatusMessage(
          data?.error ||
            `Something went wrong sending your request. Please call us on ${site.phoneDisplay} or try WhatsApp instead.`,
        );
        return;
      }

      setStatus("success");
      setStatusMessage(
        `Thank you, ${name.trim().split(" ")[0]}. We received your request for ${service} on ${formatDateLong(date)} at ${formatTime12(time)}. The front desk will contact you on ${normalisePhone(phone)} to confirm. Please bring your request form and ID.`,
      );
      // Reset form
      setName(""); setPhone(""); setEmail(""); setService(""); setVisitType("");
      setDate(""); setTime(""); setHasRequestForm(false); setConsent(false); setNote("");
    } catch {
      setStatus("error");
      setStatusMessage(
        `Something went wrong sending your request. Please call us on ${site.phoneDisplay} or try WhatsApp instead.`,
      );
    }
  }

  const waUrl = buildWhatsAppUrl({
    service: service || undefined,
    visitType: visitType || undefined,
    date: date || undefined,
    time: time || undefined,
    name: name || undefined,
    phone: phone || undefined,
    hasRequestForm,
    note: note || undefined,
  });

  const inputCls = (hasError?: string) =>
    `mt-1.5 block min-h-11 w-full rounded-lg border bg-white px-3.5 py-2.5 text-base text-brand-950 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-brand-900 ${
      hasError ? "border-red-600" : "border-brand-900/25"
    }`;

  const errCls = "mt-1 text-sm text-red-700";

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-2xl border border-brand-900/10 bg-white p-6 shadow-sm sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        {/* Name */}
        <div className="field">
          <label htmlFor="name" className="font-semibold text-brand-900">
            Full name <span aria-hidden="true">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={inputCls(errors.name)}
          />
          {errors.name && <p id="name-error" className={errCls} role="alert">{errors.name}</p>}
        </div>

        {/* Phone */}
        <div className="field">
          <label htmlFor="phone" className="font-semibold text-brand-900">
            Phone <span aria-hidden="true">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            placeholder="07XX XXX XXX"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "phone-error phone-hint" : "phone-hint"}
            className={inputCls(errors.phone)}
          />
          <p id="phone-hint" className="mt-1 text-sm text-brand-800/70">Kenyan numbers only (07XX, 01XX or +254).</p>
          {errors.phone && <p id="phone-error" className={errCls} role="alert">{errors.phone}</p>}
        </div>

        {/* Email (optional) */}
        <div className="field">
          <label htmlFor="email" className="font-semibold text-brand-900">
            Email <span className="font-normal text-brand-800/60">(optional)</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={inputCls(errors.email)}
          />
          {errors.email && <p id="email-error" className={errCls} role="alert">{errors.email}</p>}
        </div>

        {/* Service */}
        <div className="field">
          <label htmlFor="service" className="font-semibold text-brand-900">
            Service <span aria-hidden="true">*</span>
          </label>
          <select
            id="service"
            name="service"
            required
            value={service}
            onChange={(e) => setService(e.target.value)}
            aria-invalid={!!errors.service}
            aria-describedby={errors.service ? "service-error service-hint" : "service-hint"}
            className={inputCls(errors.service)}
          >
            <option value="" disabled>Select a service</option>
            {site.services.filter((s) => s.bookable).map((s) => (
              <option key={s.id} value={s.name}>{s.name}</option>
            ))}
          </select>
          <p id="service-hint" className="mt-1 text-sm text-brand-800/70">{site.booking.prepNote}</p>
          {errors.service && <p id="service-error" className={errCls} role="alert">{errors.service}</p>}
        </div>

        {/* Visit type */}
        <div className="field">
          <label htmlFor="visit-type" className="font-semibold text-brand-900">
            Type of visit <span aria-hidden="true">*</span>
          </label>
          <select
            id="visit-type"
            name="visitType"
            required
            value={visitType}
            onChange={(e) => setVisitType(e.target.value)}
            aria-invalid={!!errors.visitType}
            aria-describedby={errors.visitType ? "visit-error" : undefined}
            className={inputCls(errors.visitType)}
          >
            <option value="" disabled>— Choose a visit type —</option>
            {site.booking.visitTypes.map((v) => (
              <option key={v} value={v}>{v}</option>
            ))}
          </select>
          {errors.visitType && <p id="visit-error" className={errCls} role="alert">{errors.visitType}</p>}
        </div>

        {/* Date */}
        <div className="field">
          <label htmlFor="date" className="font-semibold text-brand-900">
            Preferred date <span aria-hidden="true">*</span>
          </label>
          <input
            id="date"
            name="date"
            type="date"
            required
            min={minDate}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            aria-invalid={!!errors.date}
            aria-describedby={errors.date ? "date-error" : undefined}
            className={inputCls(errors.date)}
          />
          {errors.date && <p id="date-error" className={errCls} role="alert">{errors.date}</p>}
        </div>

        {/* Time */}
        <div className="field">
          <label htmlFor="time" className="font-semibold text-brand-900">
            Preferred time <span aria-hidden="true">*</span>
          </label>
          <select
            id="time"
            name="time"
            required
            disabled={!date}
            value={time}
            onChange={(e) => setTime(e.target.value)}
            aria-invalid={!!errors.time}
            aria-describedby={errors.time ? "time-error time-hint" : "time-hint"}
            className={inputCls(errors.time)}
          >
            <option value="" disabled>
              {date ? "Choose a time" : "Choose a date first"}
            </option>
            {slots.map((s) => (
              <option key={s.value} value={s.value} disabled={s.disabled}>
                {s.label}{s.disabled ? " (passed)" : ""}
              </option>
            ))}
          </select>
          <p id="time-hint" className="mt-1 text-sm text-brand-800/70">
            Hourly slots based on our opening hours — we will confirm by phone or WhatsApp.
          </p>
          {errors.time && <p id="time-error" className={errCls} role="alert">{errors.time}</p>}
        </div>
      </div>

      {/* Note */}
      <div className="mt-5">
        <label htmlFor="note" className="font-semibold text-brand-900">
          Anything we should know? <span className="font-normal text-brand-800/60">(optional)</span>
        </label>
        <textarea
          id="note"
          name="note"
          rows={3}
          placeholder="e.g. test names from your doctor's request, preferred collection time…"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="mt-1.5 block w-full rounded-lg border border-brand-900/25 bg-white px-3.5 py-2.5 text-base text-brand-950 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-brand-900"
        />
      </div>

      {/* Request form checkbox */}
      <div className="mt-5 flex items-start gap-3">
        <input
          id="has-request-form"
          name="hasRequestForm"
          type="checkbox"
          checked={hasRequestForm}
          onChange={(e) => setHasRequestForm(e.target.checked)}
          className="mt-1 h-5 w-5 shrink-0 accent-brand-900"
        />
        <label htmlFor="has-request-form" className="text-brand-900">
          I have a doctor&apos;s request form
        </label>
      </div>

      {/* Consent */}
      <div className="mt-4 flex items-start gap-3">
        <input
          id="consent"
          name="consent"
          type="checkbox"
          required
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          aria-invalid={!!errors.consent}
          aria-describedby={errors.consent ? "consent-error" : "consent-hint"}
          className="mt-1 h-5 w-5 shrink-0 accent-brand-900"
        />
        <label htmlFor="consent" className="text-sm text-brand-800">
          I agree to {site.name} processing my personal data to respond to this request, as
          described in our{" "}
          <a href="/privacy" className="font-semibold text-brand-700 underline underline-offset-2">
            privacy policy
          </a>
          . <span aria-hidden="true">*</span>
        </label>
      </div>
      {errors.consent && <p id="consent-error" className={errCls} role="alert">{errors.consent}</p>}
      <p id="consent-hint" className="sr-only">Required to submit the form.</p>

      {/* Honeypot — hidden from humans */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {/* Status */}
      <div
        ref={statusRef}
        tabIndex={-1}
        aria-live="polite"
        className={`mt-6 rounded-lg px-4 py-3 text-sm font-semibold ${
          status === "success"
            ? "bg-emerald-50 text-emerald-900"
            : status === "error"
              ? "bg-red-50 text-red-800"
              : status === "loading"
                ? "bg-sea-100 text-brand-900"
                : ""
        }`}
      >
        {statusMessage}
      </div>

      {/* Actions */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex min-h-12 flex-1 items-center justify-center rounded-lg bg-saffron-500 px-6 py-3 font-bold text-brand-950 transition-colors hover:bg-saffron-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-900 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "loading" ? "Sending…" : "Request booking"}
        </button>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 flex-1 items-center justify-center rounded-lg bg-[#25D366] px-6 py-3 font-bold text-white transition-colors hover:bg-[#1eb856] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-900"
        >
          Book on WhatsApp
        </a>
      </div>

      <p className="mt-4 text-center text-sm text-brand-800/70">
        Prefer to talk? Call{" "}
        <a href={`tel:${site.phoneTel}`} className="font-semibold text-brand-700 underline underline-offset-2">
          {site.phoneDisplay}
        </a>{" "}
        during opening hours.
      </p>
    </form>
  );
}
