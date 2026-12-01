import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import { HoursTable } from "@/components/ui/HoursTable";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { MapEmbed } from "@/components/ui/MapEmbed";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.name} — ${site.tagline} Learn about our mission, service standards and commitment to accurate, confidential laboratory testing in Westlands, Nairobi.`,
};

export default function AboutPage() {
  return (
    <>
      <div className="bg-brand-900 text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-sm text-sea-200/80">
            <Link href="/" className="hover:underline">Home</Link>
            <span aria-hidden="true"> / </span>
            <span>About</span>
          </nav>
          <h1 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">About {site.name}</h1>
          <p className="mt-3 max-w-2xl text-sea-100/85">{site.tagline}</p>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-bold text-brand-900">Our mission</h2>
            <p className="mt-4 text-lg leading-relaxed text-brand-800/90">{site.mission}</p>
            <p className="mt-4 text-brand-800/80">
              We are a diagnostic laboratory in Westlands, Nairobi, serving patients and the
              clinicians who refer to us. Our work is simple to describe and serious in
              practice: collect the right sample, run the right test, and report the result
              accurately and confidentially.
            </p>
            <div className="mt-6">
              <StatusBadge />
            </div>
          </div>
          <div className="rounded-2xl border border-brand-900/10 bg-white p-6">
            <h2 className="font-display text-xl font-bold text-brand-900">Find us</h2>
            <address className="mt-3 not-italic text-brand-800">
              {site.address.full}
            </address>
            <p className="mt-1 text-sm text-brand-800/70">{site.address.firstFloorNote}</p>
            <div className="mt-4">
              <Button href={site.address.directionsUrl} variant="secondary">Get directions</Button>
            </div>
          </div>
        </div>

        {/* Standards */}
        <section className="mt-16" aria-labelledby="standards-heading">
          <h2 id="standards-heading" className="font-display text-2xl font-bold text-brand-900 sm:text-3xl">
            Our service standards
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {site.standards.map((s) => (
              <div key={s.title} className="rounded-xl border border-brand-900/10 bg-white p-5">
                <h3 className="font-display text-lg font-bold text-brand-900">{s.title}</h3>
                <p className="mt-2 text-sm text-brand-800/80">{s.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Quality & confidentiality */}
        <section className="mt-16 grid gap-8 lg:grid-cols-2" aria-labelledby="quality-heading">
          <div className="rounded-2xl border border-brand-900/10 bg-white p-6">
            <h2 id="quality-heading" className="font-display text-xl font-bold text-brand-900">
              Quality and confidentiality
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-brand-800/90">
              <li>All tests are performed under strict internal and external quality control programs.</li>
              <li>Results and personal information are kept private, in line with local regulations.</li>
              <li>Our staff are identifiable by name badges.</li>
              <li>Every sample is handled in a clean, safe and sterile environment.</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-brand-900/10 bg-white p-6">
            <h2 className="font-display text-xl font-bold text-brand-900">Your rights and responsibilities</h2>
            <p className="mt-4 text-sm leading-relaxed text-brand-800/90">{site.rightsNote}</p>
            <h3 className="mt-5 font-display text-lg font-bold text-brand-900">Feedback and complaints</h3>
            <p className="mt-2 text-sm leading-relaxed text-brand-800/80">{site.complaintsNote}</p>
          </div>
        </section>

        {/* Hours */}
        <section className="mt-16 max-w-md" aria-labelledby="hours-heading">
          <h2 id="hours-heading" className="font-display text-2xl font-bold text-brand-900">Opening hours</h2>
          <div className="mt-4 rounded-xl border border-brand-900/10 bg-white p-4">
            <HoursTable />
          </div>
        </section>
      </div>

      <MapEmbed className="mx-auto mt-4 max-w-6xl px-4 sm:px-6" />
    </>
  );
}
