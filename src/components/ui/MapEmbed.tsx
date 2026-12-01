import { site } from "@/config/site";

/** Lazy-loaded Google Map embed. */
export function MapEmbed({ className = "" }: { className?: string }) {
  return (
    <iframe
      title={`Map showing ${site.name} at ${site.address.full}`}
      src={site.address.embedUrl}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      allowFullScreen
      className={`h-80 w-full rounded-xl border border-brand-900/10 ${className}`}
    />
  );
}
