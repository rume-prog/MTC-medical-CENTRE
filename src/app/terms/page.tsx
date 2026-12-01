import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `The terms that apply when you use the ${site.name} website and laboratory services.`,
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <nav aria-label="Breadcrumb" className="text-sm text-brand-800/70">
        <Link href="/" className="hover:underline">Home</Link>
        <span aria-hidden="true"> / </span>
        <span>Terms of Service</span>
      </nav>
      <h1 className="mt-4 font-display text-3xl font-extrabold text-brand-900">Terms of Service</h1>

      <div className="mt-4 rounded-lg border border-saffron-500/40 bg-saffron-500/10 p-4 text-sm text-brand-900">
        <strong>Draft for review.</strong> This page is a plain-language draft and has not
        yet been reviewed by a lawyer. It will be updated before the website goes live.
      </div>

      <div className="mt-8 space-y-6 text-brand-800/90">
        <section>
          <h2 className="font-display text-xl font-bold text-brand-900">About these terms</h2>
          <p>
            These terms apply when you use the {site.name} website or our laboratory
            services at {site.address.full}. By using the website or our services you agree
            to these terms.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-brand-900">Our services</h2>
          <p>
            {site.name} is a diagnostic laboratory. We perform the tests listed on our
            Services page. We do not provide medical consultations, diagnoses or treatment
            advice — your doctor interprets your results and decides your care.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-brand-900">Booking</h2>
          <ul className="list-disc space-y-1 pl-5">
            <li>You can book a test online, on WhatsApp, or by phone.</li>
            <li>A booking request is not confirmed until we contact you.</li>
            <li>Please arrive on time and bring any doctor&apos;s request form and your ID.</li>
            <li>Some tests need preparation such as fasting — we will tell you when you book.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-brand-900">Your responsibilities</h2>
          <ul className="list-disc space-y-1 pl-5">
            <li>Give us accurate information when you book.</li>
            <li>Follow any preparation instructions we give you.</li>
            <li>Treat our staff and premises with respect.</li>
            <li>Attend your appointment on time or let us know if you cannot come.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-brand-900">Results</h2>
          <p>
            Routine results are available within 48 hours of sample collection; complex
            tests may take longer. We release results only to you or to someone you have
            authorised. We are not responsible for how you or others interpret your
            results — please discuss them with your doctor.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-brand-900">Pricing</h2>
          <p>
            Prices are not listed on this website. Please call us on {site.phoneDisplay} or
            ask when you book for a clear quote before any test is done.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-brand-900">Website content</h2>
          <p>
            The information on this website is general in nature and does not replace
            professional medical advice. While we work to keep it accurate, we do not
            guarantee that it is complete or error-free.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-brand-900">Limitation of liability</h2>
          <p>
            To the extent allowed by Kenyan law, {site.name} is not liable for indirect or
            consequential losses arising from your use of this website or our services.
            Nothing in these terms limits liability that cannot be limited by law.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-brand-900">Changes</h2>
          <p>
            We may update these terms from time to time. The current version is always on
            this page. Last updated: December 2026. {/* CONFIRM WITH CLIENT: review date */}
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-brand-900">Contact</h2>
          <p>
            Questions about these terms? Contact {site.name} at {site.address.full}, on{" "}
            {site.phoneDisplay}, or at {site.email}.
          </p>
        </section>
      </div>
    </div>
  );
}
