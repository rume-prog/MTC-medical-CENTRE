"use client";

import { useEffect, useState } from "react";

/** Copyright year rendered after mount (avoids unstable new Date() at build
    and hydration mismatch — server and first client render both show a
    placeholder, then the real year is set in an effect). */
export function CurrentYear() {
  const [year, setYear] = useState<number | null>(null);
  useEffect(() => {
    const t = setTimeout(() => setYear(new Date().getFullYear()), 0);
    return () => clearTimeout(t);
  }, []);
  return <>{year ?? "\u00A0"}</>;
}
