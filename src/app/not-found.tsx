import Link from "next/link";
import { site } from "@/config/site";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center sm:px-6">
      <p className="font-display text-6xl font-extrabold text-brand-900">404</p>
      <h1 className="mt-4 font-display text-2xl font-bold text-brand-900">
        Page not found
      </h1>
      <p className="mt-3 text-brand-800/80">
        The page you are looking for does not exist or may have moved. If you need help,
        call us on{" "}
        <a href={`tel:${site.phoneTel}`} className="font-semibold text-brand-700 underline underline-offset-2">
          {site.phoneDisplay}
        </a>
        .
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center rounded-lg bg-brand-900 px-5 py-2.5 font-semibold text-white hover:bg-brand-800"
        >
          Back to home
        </Link>
        <Link
          href="/book"
          className="inline-flex min-h-11 items-center rounded-lg bg-saffron-500 px-5 py-2.5 font-semibold text-brand-950 hover:bg-saffron-400"
        >
          Book a test
        </Link>
      </div>
    </div>
  );
}
