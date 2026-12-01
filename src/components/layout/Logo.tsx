import Link from "next/link";
import { site } from "@/config/site";

/** Text-based logo placeholder — swap for a real logo/image here. */
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      href="/"
      className={`inline-flex items-baseline gap-1 font-display text-xl font-bold tracking-tight ${
        light ? "text-white" : "text-brand-900"
      }`}
      aria-label={`${site.name} — home`}
    >
      <span>{site.shortName}</span>
      <span className={`text-sm font-semibold ${light ? "text-sea-200" : "text-brand-600"}`}>
        Medical Centre
      </span>
    </Link>
  );
}
