import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} collects, uses and protects your personal information when you use this website or our laboratory services.`,
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <nav aria-label="Breadcrumb" className="text-sm text-brand-800/70">
        <Link href="/" className="hover:underline">Home</Link>
        <span aria-hidden="true"> / </span>
        <span>Privacy Policy</span>
      </nav>
      <h1 className="mt-4 font-display text-3xl font-extrabold text-brand-900">Privacy Policy</h1>

      <div className="mt-4 rounded-lg border border-saffron-500/40 bg-saffron-500/10 p-4 text-sm text-brand-900">
        <strong>Draft for review.</strong> This page is a plain-language draft and has not
        yet been reviewed by a lawyer. It will be updated before the website goes live.
      </div>

      <div className="prose mt-8 space-y-6 text-brand-800/90">
        <section>
          <h2 className="font-display text-xl font-bold text-brand-900">Who we are</h2>
          <p>
            {site.name} is a diagnostic laboratory located at {site.address.full}. You can
            reach us on {site.phoneDisplay} or at {site.email}.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-brand-900">The law we follow</h2>
          <p>
            We handle personal data in line with Kenya&apos;s <strong>Data Protection Act,
            2019</strong> and its regulations. Under that law you have rights over your
            personal data, including the right to know what we hold, to correct it, and to
            have it deleted where the law allows.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-brand-900">What we collect</h2>
          <ul className="list-disc space-y-1 pl-5">
            <li><strong>Booking form:</strong> your name, phone number, optional email, chosen service, preferred date and time, and any note you add.</li>
            <li><strong>Test requests:</strong> details of the tests you ask us to perform, and any doctor&apos;s request form you bring.</li>
            <li><strong>Results:</strong> your test results and the records needed to report them accurately.</li>
            <li><strong>Communications:</strong> messages you send us by phone, WhatsApp or email.</li>
          </ul>
          <p>We do <strong>not</strong> ask for your national ID number, medical history or past test results through the online booking form.</p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-brand-900">How we use your data</h2>
          <ul className="list-disc space-y-1 pl-5">
            <li>To book your test and confirm your appointment.</li>
            <li>To perform the tests you request and report your results.</li>
            <li>To contact you about your results or an appointment.</li>
            <li>To keep accurate laboratory records as required by health regulations.</li>
            <li>To respond to complaints or feedback.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-brand-900">Who we share it with</h2>
          <p>
            We do not sell your personal data. We may share it only with the clinicians or
            facilities involved in your care (for example, the doctor who requested your
            test), with laboratories or suppliers we work with, or where the law requires
            it. Your results are released only to you or to someone you have authorised.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-brand-900">How long we keep it</h2>
          <p>
            We keep your records for as long as health regulations and laboratory
            accreditation standards require, after which they are securely destroyed or
            anonymised. {/* CONFIRM WITH CLIENT: confirm retention period */}
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-brand-900">Your rights</h2>
          <p>
            You may ask us what personal data we hold about you, ask us to correct it, or
            ask us to delete it where the law allows. To exercise any of these rights,
            contact us on {site.phoneDisplay} or {site.email}. We will respond within the
            time required by the Data Protection Act, 2019.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-brand-900">Security</h2>
          <p>
            We take reasonable technical and organisational measures to protect your
            personal data against unauthorised access, loss or disclosure. No method of
            transmission over the internet is completely secure, but we work to keep your
            information safe.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-brand-900">Cookies</h2>
          <p>
            This website does not use tracking cookies. It may use essential cookies or
            similar technologies needed for the site to work.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-brand-900">Changes to this policy</h2>
          <p>
            If we change this policy we will update this page and note the date of the
            change. Last updated: December 2026. {/* CONFIRM WITH CLIENT: review date */}
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-brand-900">Contact us</h2>
          <p>
            Questions about this policy or your data? Contact {site.name} at{" "}
            {site.address.full}, on {site.phoneDisplay}, or at {site.email}.
          </p>
        </section>
      </div>
    </div>
  );
}
