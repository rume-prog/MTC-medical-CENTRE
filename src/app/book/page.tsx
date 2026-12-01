import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { BookingForm } from "@/components/booking/BookingForm";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Book a Test",
  description:
    "Book a laboratory test at MTC Medical Centre, Westlands, Nairobi. Choose a service, date and time — we'll confirm by phone or WhatsApp.",
};

export default function BookPage() {
  return (
    <>
      <div className="bg-brand-900 text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-sm text-sea-200/80">
            <Link href="/" className="hover:underline">Home</Link>
            <span aria-hidden="true"> / </span>
            <span>Book a Test</span>
          </nav>
          <h1 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">Book a test</h1>
          <p className="mt-3 max-w-2xl text-sea-100/85">
            Fill in the form below and we will call or WhatsApp you to confirm your booking.
          </p>
        </div>
      </div>

      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6" aria-label="Booking form">
        <Suspense fallback={<div className="rounded-2xl border border-brand-900/10 bg-white p-8 text-brand-800">Loading booking form…</div>}>
          <BookingForm />
        </Suspense>
        <p className="mt-6 text-center text-sm text-brand-800/70">
          {site.address.firstFloorNote} {site.address.full}
        </p>
      </section>
    </>
  );
}
