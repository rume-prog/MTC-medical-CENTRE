import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { Accordion } from "@/components/ui/Accordion";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Laboratory services at MTC Medical Centre, Westlands, Nairobi — phlebotomy, clinical biochemistry, hematology, microbiology, immunology, urinalysis and pathology.",
};

export default function ServicesPage() {
  return (
    <>
      <div className="bg-brand-900 text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-sm text-sea-200/80">
            <Link href="/" className="hover:underline">Home</Link>
            <span aria-hidden="true"> / </span>
            <span>Services</span>
          </nav>
          <h1 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">
            Our laboratory services
          </h1>
          <p className="mt-3 max-w-2xl text-sea-100/85">
            All tests below are performed at our Westlands laboratory. Not sure which test
            you need? Your doctor will advise — or call us and we will help.
          </p>
        </div>
      </div>

      {/* Sticky quick-jump */}
      <nav
        aria-label="Jump to a service"
        className="sticky top-16 z-30 border-b border-brand-900/10 bg-offwhite/95 backdrop-blur"
      >
        <div className="mx-auto max-w-6xl overflow-x-auto px-4 sm:px-6">
          <ul className="flex gap-1 py-2">
            {site.services.map((s) => (
              <li key={s.id} className="shrink-0">
                <a
                  href={`#${s.id}`}
                  className="inline-flex min-h-11 items-center rounded-lg px-3 py-2 text-sm font-semibold text-brand-800 hover:bg-sea-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-900"
                >
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Service sections */}
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        {site.services.map((s) => (
          <section
            key={s.id}
            id={s.id}
            aria-labelledby={`${s.id}-title`}
            className="scroll-mt-36 border-b border-brand-900/10 py-10 first:pt-0 last:border-b-0"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="max-w-2xl">
                <h2 id={`${s.id}-title`} className="font-display text-2xl font-bold text-brand-900">
                  {s.name}
                </h2>
                <p className="mt-1 text-sm font-semibold text-brand-700">{s.availability}</p>
              </div>
              {s.bookable && (
                <Button href={`/book?service=${encodeURIComponent(s.name)}`} variant="primary">
                  Book this service
                </Button>
              )}
            </div>

            <p className="mt-4 max-w-2xl text-brand-800/90">{s.description}</p>

            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div className="rounded-xl border border-brand-900/10 bg-white p-5">
                <h3 className="font-display text-lg font-bold text-brand-900">What&apos;s included</h3>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-brand-800/90">
                  {s.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-brand-900/10 bg-white p-5">
                <h3 className="font-display text-lg font-bold text-brand-900">Good to know</h3>
                <dl className="mt-3 space-y-3 text-sm">
                  <div>
                    <dt className="font-semibold text-brand-900">Preparation</dt>
                    <dd className="text-brand-800/80">{s.preparation}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-brand-900">Time needed</dt>
                    <dd className="text-brand-800/80">{s.duration}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-brand-900">Pricing</dt>
                    <dd className="text-brand-800/80">Contact us for pricing — call {site.phoneDisplay}.</dd>
                  </div>
                </dl>
              </div>
            </div>

            {s.faqs.length > 0 && (
              <div className="mt-6 max-w-2xl">
                <Accordion items={s.faqs} />
              </div>
            )}
          </section>
        ))}
      </div>

      {/* Standards */}
      <section className="bg-sea-100/60" aria-labelledby="standards-heading">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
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
          <div className="mt-8 rounded-xl border border-brand-900/10 bg-white p-6">
            <h3 className="font-display text-lg font-bold text-brand-900">Your rights and responsibilities</h3>
            <p className="mt-2 text-sm text-brand-800/80">{site.rightsNote}</p>
            <h3 className="mt-5 font-display text-lg font-bold text-brand-900">Feedback and complaints</h3>
            <p className="mt-2 text-sm text-brand-800/80">{site.complaintsNote}</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-900 text-white" aria-labelledby="cta-heading">
        <div className="mx-auto max-w-6xl px-4 py-14 text-center sm:px-6">
          <h2 id="cta-heading" className="font-display text-2xl font-bold sm:text-3xl">
            Ready when you are
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sea-100/85">
            Book ahead, call us, or find us at Euro Towers on Muthithi Road, Westlands.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button href="/book" variant="primary">Book a test</Button>
            <Button href={`tel:${site.phoneTel}`} variant="secondary">Call {site.phoneDisplay}</Button>
            <Button href={site.address.directionsUrl} variant="ghost" className="border-white text-white hover:bg-white/10">Get directions</Button>
          </div>
        </div>
      </section>
    </>
  );
}
