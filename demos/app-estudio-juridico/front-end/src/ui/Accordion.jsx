import { useState } from "react";

export function Accordion({ items, className = "" }) {
  return (
    <div className={`divide-y divide-theme-border border-t border-theme-border ${className}`}>
      {items.map((item, i) => (
        <AccordionItem key={i} {...item} />
      ))}
    </div>
  );
}

function AccordionItem({ q, a }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="group">
      <button
        onClick={() => setOpen(!open)}
        className="w-full cursor-pointer py-5 text-left text-theme-text-primary font-medium hover:text-brand-gold transition-colors flex items-center justify-between"
      >
        <span className="pr-4">{q}</span>
        <svg
          className={`w-4 h-4 flex-shrink-0 text-theme-muted transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div
        className={`overflow-hidden transition-all duration-200 ${
          open ? "max-h-40 pb-5" : "max-h-0"
        }`}
      >
        <p className="text-theme-text-secondary text-sm leading-relaxed">{a}</p>
      </div>
    </div>
  );
}
