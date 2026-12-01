import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import { HoursTable } from "@/components/ui/HoursTable";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { MapEmbed } from "@/components/ui/MapEmbed";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Contact & Location",
  description:
    "Find MTC Medical Centre laboratory in Westlands, Nairobi — address, phone, WhatsApp, email, opening hours and map. Call or visit us today.",
};

export default function ContactPage() {
  return (
    <>
      <div className="bg-brand-900 text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-sm text-sea-200/80">
            <Link href="/" className="hover:underline">Home</Link>
            <span aria-hidden="true"> / </span>
            <span>Contact</span>
          </nav>
          <h1 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">Contact &amp; location</h1>
          <p className="mt-3 max-w-2xl text-sea-100/85">
            Visit us, call us, or book a test ahead — we&apos;re here to help.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2">
          {/* Contact details */}
          <div>
            <h2 className="font-display text-2xl font-bold text-brand-900">Get in touch</h2>
            <dl className="mt-6 space-y-4">
              <div className="rounded-xl border border-brand-900/10 bg-white p-4">
                <dt className="text-sm font-bold uppercase tracking-wide text-brand-700">Address</dt>
                <dd className="mt-1 text-brand-900">{site.address.full}</dd>
              </div>
              <div className="rounded-xl border border-brand-900/10 bg-white p-4">
                <dt className="text-sm font-bold uppercase tracking-wide text-brand-700">Phone</dt>
                <dd className="mt-1">
                  <a href={`tel:${site.phoneTel}`} className="text-lg font-semibold text-brand-900 underline underline-offset-2">
                    {site.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div className="rounded-xl border border-brand-900/10 bg-white p-4">
                <dt className="text-sm font-bold uppercase tracking-wide text-brand-700">WhatsApp</dt>
                <dd className="mt-1">
                  <a
                    href={`https://wa.me/${site.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-brand-900 underline underline-offset-2"
                  >
                    Chat with us
                  </a>
                </dd>
              </div>
              <div className="rounded-xl border border-brand-900/10 bg-white p-4">
                <dt className="text-sm font-bold uppercase tracking-wide text-brand-700">Email</dt>
                <dd className="mt-1">
                  <a href={`mailto:${site.email}`} className="font-semibold text-brand-900 underline underline-offset-2">
                    {site.email}
                  </a>
                </dd>
              </div>
            </dl>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href={site.address.directionsUrl} variant="primary">Get directions</Button>
              <Button href="/book" variant="secondary">Book a test</Button>
            </div>
            <p className="mt-4 text-sm text-brand-800/80">{site.address.firstFloorNote}</p>
          </div>

          {/* Hours */}
          <div>
            <h2 className="font-display text-2xl font-bold text-brand-900">Opening hours</h2>
            <div className="mt-6 rounded-xl border border-brand-900/10 bg-white p-5">
              <HoursTable />
              <div className="mt-4 border-t border-brand-900/10 pt-4">
                <StatusBadge />
              </div>
            </div>
            <p className="mt-4 text-sm text-brand-800/70">
              Hours are in East Africa Time (Nairobi). We are closed on public holidays —
              please call ahead if unsure. {/* CONFIRM WITH CLIENT: public holiday policy */}
            </p>
          </div>
        </div>

        {/* Map */}
        <div className="mt-14">
          <h2 className="font-display text-2xl font-bold text-brand-900">Find us on the map</h2>
          <div className="mt-4">
            <MapEmbed />
          </div>
        </div>
      </div>
    </>
  );
}
