import { site } from "@/config/site";

/** Sticky bottom bar on mobile: Call / WhatsApp / Book.
    Hidden on lg+; adds bottom padding so it never covers content. */
export function MobileActionBar() {
  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-brand-900/10 bg-offwhite/95 backdrop-blur lg:hidden"
    >
      <a
        href={`tel:${site.phoneTel}`}
        className="flex min-h-12 items-center justify-center text-sm font-bold text-brand-900 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand-900"
      >
        Call
      </a>
      <a
        href={`https://wa.me/${site.whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-12 items-center justify-center border-x border-brand-900/10 text-sm font-bold text-brand-900 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand-900"
      >
        WhatsApp
      </a>
      <a
        href="/book"
        className="flex min-h-12 items-center justify-center bg-saffron-500 text-sm font-bold text-brand-950 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand-900"
      >
        Book
      </a>
    </nav>
  );
}
