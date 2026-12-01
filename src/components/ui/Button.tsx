import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "whatsapp" | "ghost";

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-base font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-900";

const variants: Record<Variant, string> = {
  primary: "bg-saffron-500 text-brand-950 hover:bg-saffron-400",
  secondary: "bg-brand-900 text-white hover:bg-brand-800",
  whatsapp: "bg-[#25D366] text-white hover:bg-[#1eb856]",
  ghost: "border-2 border-brand-900 bg-transparent text-brand-900 hover:bg-sea-100",
};

interface ButtonProps {
  href?: string;
  variant?: Variant;
  className?: string;
  children: ReactNode;
  external?: boolean;
}

export function Button({ href, variant = "primary", className = "", children, external }: ButtonProps) {
  const cls = `${base} ${variants[variant]} ${className}`;
  if (href) {
    if (external || href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:")) {
      return (
        <a href={href} className={cls} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }
  return <button type="button" className={cls}>{children}</button>;
}
