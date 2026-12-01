import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { HoursTable } from "@/components/ui/HoursTable";
import { MapEmbed } from "@/components/ui/MapEmbed";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: { absolute: site.seo.defaultTitle },
  description: site.seo.defaultDescription,
};

const keyServices = site.services.slice(0, 4);

const steps = [
  {
    title: "Book",
    text: "Book a test online, on WhatsApp, or call us. Tell us which tests you need — a doctor's request form helps but is not always required.",
  },
  {
    title: "Visit",
    text: "Come to our Westlands laboratory during opening hours. We collect your sample quickly — most collections take 10–15 minutes.",
  },
  {
    title: "Get your results",
    text: "Routine results are available within 48 hours of sample collection. We will explain how your results are released when you book.", // CONFIRM WITH CLIENT: confirm turnaround times
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-brand-900 text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="animate-fade-up max-w-2xl">
            <StatusBadge className="border-white/20 bg-white/10 text-sea-100" />
            <h1 className="mt-6 font-display text-4xl font-extrabold leading-tight sm:text-5xl">
              Accurate results, exceptional care
            </h1>
            <p className="mt-4 text-lg text-sea-100/90">{site.tagline}</p>
            <p className="mt-4 max-w-xl text-sea-100/80">
              {site.name} is a diagnostic laboratory in Westlands, Nairobi — blood tests,
              clinical biochemistry, hematology, microbiology, immunology, urinalysis and
              pathology.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/book" variant="primary">Book a test</Button>
              <Button href={`tel:${site.phoneTel}`} variant="secondary">Call us</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Key services */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6" aria-labelledby="services-heading">
        <h2 id="services-heading" className="font-display text-2xl font-bold text-brand-900 sm:text-3xl">
          Our laboratory services
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {keyServices.map((s) => (
            <Link
              key={s.id}
              href={`/services#${s.id}`}
              className="group rounded-xl border border-brand-900/10 bg-white p-5 transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-900"
            >
              <h3 className="font-display text-lg font-bold text-brand-900 group-hover:underline">
                {s.name}
              </h3>
              <p className="mt-2 line-clamp-3 text-sm text-brand-800/80">{s.description}</p>
              <span className="mt-3 inline-block text-sm font-semibold text-brand-700">
                Learn more →
              </span>
            </Link>
          ))}
        </div>
        <p className="mt-6">
          <Link href="/services" className="font-semibold text-brand-700 underline underline-offset-4 hover:text-brand-900">
            View all services →
          </Link>
        </p>
      </section>

      {/* How it works */}
      <section className="bg-sea-100/60" aria-labelledby="how-heading">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 id="how-heading" className="font-display text-2xl font-bold text-brand-900 sm:text-3xl">
            How it works
          </h2>
          <ol className="mt-8 grid gap-6 sm:grid-cols-3">
            {steps.map((step, i) => (
              <li key={step.title} className="rounded-xl bg-white p-6 shadow-sm">
                <span
                  aria-hidden="true"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-saffron-500 font-display text-lg font-bold text-brand-950"
                >
                  {i + 1}
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-brand-900">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-800/80">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Service standards summary */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6" aria-labelledby="standards-heading">
        <h2 id="standards-heading" className="font-display text-2xl font-bold text-brand-900 sm:text-3xl">
          Our service standards
        </h2>
        <p className="mt-3 max-w-2xl text-brand-800/80">{site.mission}</p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {site.standards.map((s) => (
            <li key={s.title} className="rounded-xl border border-brand-900/10 bg-white p-5">
              <h3 className="font-display text-lg font-bold text-brand-900">{s.title}</h3>
              <p className="mt-2 text-sm text-brand-800/80">{s.text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6">
          <Link href="/about" className="font-semibold text-brand-700 underline underline-offset-4 hover:text-brand-900">
            More about us →
          </Link>
        </p>
      </section>

      {/* Location + hours */}
      <section className="bg-sea-100/60" aria-labelledby="visit-heading">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <h2 id="visit-heading" className="font-display text-2xl font-bold text-brand-900 sm:text-3xl">
                Visit us in Westlands
              </h2>
              <address className="mt-4 text-lg not-italic text-brand-800">
                {site.address.full}
              </address>
              <p className="mt-2 text-brand-800/80">{site.address.firstFloorNote}</p>
              <div className="mt-6">
                <Button href={site.address.directionsUrl} variant="secondary">Get directions</Button>
              </div>
              <div className="mt-8 max-w-md">
                <h3 className="font-display text-lg font-bold text-brand-900">Opening hours</h3>
                <div className="mt-3 rounded-xl border border-brand-900/10 bg-white p-4">
                  <HoursTable />
                </div>
              </div>
            </div>
            <MapEmbed />
          </div>
        </div>
      </section>

      {/* CTA band */}
      <section className="bg-saffron-500" aria-labelledby="cta-heading">
        <div className="mx-auto max-w-6xl px-4 py-14 text-center sm:px-6">
          <h2 id="cta-heading" className="font-display text-2xl font-bold text-brand-950 sm:text-3xl">
            Ready when you are
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-brand-950/80">
            Book ahead, call us, or find us at Euro Towers on Muthithi Road, Westlands.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button href="/book" variant="secondary">Book a test</Button>
            <Button href={`tel:${site.phoneTel}`} variant="ghost" className="border-brand-950 text-brand-950 hover:bg-brand-950/10">Call {site.phoneDisplay}</Button>
          </div>
        </div>
      </section>
    </>
  );
}
