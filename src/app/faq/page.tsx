import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import { Accordion } from "@/components/ui/Accordion";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to common questions about testing at MTC Medical Centre — preparation and fasting, what to bring, how long results take, how results are delivered, and how to give feedback.",
};

export default function FaqPage() {
  return (
    <>
      <div className="bg-brand-900 text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-sm text-sea-200/80">
            <Link href="/" className="hover:underline">Home</Link>
            <span aria-hidden="true"> / </span>
            <span>FAQ</span>
          </nav>
          <h1 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">
            Frequently asked questions
          </h1>
          <p className="mt-3 max-w-2xl text-sea-100/85">
            Can&apos;t find your answer? Call us on{" "}
            <a href={`tel:${site.phoneTel}`} className="font-semibold text-white underline underline-offset-2">
              {site.phoneDisplay}
            </a>{" "}
            or{" "}
            <a
              href={`https://wa.me/${site.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white underline underline-offset-2"
            >
              WhatsApp us
            </a>
            .
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <Accordion items={site.faqs} />

        <div className="mt-10 rounded-2xl border border-brand-900/10 bg-sea-100/60 p-6 text-center">
          <h2 className="font-display text-xl font-bold text-brand-900">Still have a question?</h2>
          <p className="mt-2 text-brand-800/80">
            Our team is happy to help — call, WhatsApp, or book a test and ask when you visit.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <a
              href={`tel:${site.phoneTel}`}
              className="inline-flex min-h-11 items-center rounded-lg bg-brand-900 px-5 py-2.5 font-semibold text-white hover:bg-brand-800"
            >
              Call {site.phoneDisplay}
            </a>
            <Link
              href="/book"
              className="inline-flex min-h-11 items-center rounded-lg bg-saffron-500 px-5 py-2.5 font-semibold text-brand-950 hover:bg-saffron-400"
            >
              Book a test
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
