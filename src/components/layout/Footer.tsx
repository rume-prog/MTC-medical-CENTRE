import Link from "next/link";
import { Logo } from "./Logo";
import { CurrentYear } from "./CurrentYear";
import { site } from "@/config/site";

export function Footer() {
  return (
    <footer className="mt-16 bg-brand-950 text-sea-100">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo light />
            <p className="mt-4 text-sm leading-relaxed text-sea-200/80">{site.address.full}</p>
            <p className="mt-2 text-sm">
              <a href={`tel:${site.phoneTel}`} className="font-semibold text-white hover:underline">
                {site.phoneDisplay}
              </a>
              <br />
              <a href={`mailto:${site.email}`} className="hover:underline">
                {site.email}
              </a>
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="text-sm font-bold uppercase tracking-wider text-sea-200">Quick links</h2>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="/services" className="hover:underline">Services</Link></li>
              <li><Link href="/book" className="hover:underline">Book a Test</Link></li>
              <li><Link href="/contact" className="hover:underline">Contact &amp; Location</Link></li>
              <li><Link href="/faq" className="hover:underline">FAQ</Link></li>
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-sea-200">Opening hours</h2>
            <ul className="mt-4 space-y-1.5 text-sm text-sea-200/90">
              {site.hours.map((h) => (
                <li key={h.day} className="flex justify-between gap-4">
                  <span>{h.day.slice(0, 3)}</span>
                  <span>
                    {h.open && h.close ? `${h.open.slice(0, 5)}–${h.close.slice(0, 5)}` : "Closed"}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-sea-200">Contact</h2>
            <p className="mt-4 text-sm leading-relaxed text-sea-200/80">
              Call or WhatsApp us during opening hours:{" "}
              <a href={`tel:${site.phoneTel}`} className="font-semibold text-white hover:underline">
                {site.phoneDisplay}
              </a>
            </p>
            <p className="mt-3 text-sm">
              <a
                href={`https://wa.me/${site.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-white hover:underline"
              >
                Chat on WhatsApp
              </a>
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-xs text-sea-200/70">
          <p>
            Practice licence: {site.licenceNumber} · © <CurrentYear /> {site.name}
          </p>
          <p className="mt-1">
            Your privacy matters. We only use your details to respond to your enquiry and never share them without your consent.{" "}
            <Link href="/privacy" className="underline">Privacy policy</Link>
            {" · "}
            <Link href="/terms" className="underline">Terms</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
