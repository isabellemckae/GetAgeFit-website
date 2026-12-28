"use client";

import { useState } from "react";

export type FAQItem = { question: string; answer: string };

export function FAQAccordion({ items }: { items: FAQItem[] }) {
  // FAQ page redesign (client-directed): every question starts collapsed,
  // including the first — previously `0` auto-expanded the first item,
  // which is what the brief's "featured question appearing separately at
  // the top" was actually describing (this is a shared component, so the
  // fix is one line here rather than per-page markup).
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="divide-y divide-ink-100 rounded-xl2 border border-ink-100 bg-white">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `faq-panel-${index}`;
        const buttonId = `faq-button-${index}`;
        return (
          <div key={item.question}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-semibold text-ink-800 hover:text-sage-800"
              >
                <span>{item.question}</span>
                <span
                  aria-hidden="true"
                  className={`shrink-0 text-xl leading-none text-sage-700 transition-transform duration-300 ease-soft ${
                    isOpen ? "rotate-45" : ""
                  }`}
                >
                  +
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="whitespace-pre-line px-6 pb-5 text-[0.95rem] leading-relaxed text-ink-500"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
