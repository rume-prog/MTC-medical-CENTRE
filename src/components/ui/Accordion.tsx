"use client";

import { useState } from "react";
import type { Faq } from "@/config/site";

/** Keyboard-accessible FAQ accordion (button + aria-expanded). */
export function Accordion({ items }: { items: Faq[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-brand-900/10 rounded-xl border border-brand-900/10 bg-white">
      {items.map((item, i) => {
        const open = openIndex === i;
        return (
          <div key={i}>
            <h3>
              <button
                type="button"
                className="flex min-h-11 w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-brand-950 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand-900"
                aria-expanded={open}
                aria-controls={`faq-panel-${i}`}
                id={`faq-button-${i}`}
                onClick={() => setOpenIndex(open ? null : i)}
              >
                {item.q}
                <span aria-hidden="true" className={`text-xl leading-none transition-transform ${open ? "rotate-45" : ""}`}>
                  +
                </span>
              </button>
            </h3>
            <div
              id={`faq-panel-${i}`}
              role="region"
              aria-labelledby={`faq-button-${i}`}
              hidden={!open}
              className="px-5 pb-5 text-brand-800"
            >
              {item.a}
            </div>
          </div>
        );
      })}
    </div>
  );
}
