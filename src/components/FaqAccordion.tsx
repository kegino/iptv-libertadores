import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/content/faq";
import { cn } from "@/lib/utils";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-3xl space-y-3.5">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div
            key={item.q}
            className={cn(
              "rounded-2xl overflow-hidden transition-all duration-200 border",
              isOpen
                ? "bg-[#121B36] border-[#F59E0B]/55 shadow-[0_14px_35px_-20px_rgba(245,158,11,0.38)]"
                : "bg-[#10172E]/85 border-[#F59E0B]/20 hover:border-[#F59E0B]/40",
            )}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${i}`}
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-6 py-4.5 text-left transition-colors"
            >
              <span className="font-display text-base font-bold text-[#F8FAFC] sm:text-lg">
                {item.q}
              </span>
              <span
                className={cn(
                  "grid size-8 shrink-0 place-items-center rounded-full border transition-all",
                  isOpen
                    ? "border-[#F59E0B] bg-[#F59E0B]/15 text-[#F59E0B]"
                    : "border-white/10 bg-[#070B19]/60 text-[#94A3B8]",
                )}
              >
                <ChevronDown
                  className={cn("size-4 transition-transform duration-200", isOpen && "rotate-180")}
                  aria-hidden="true"
                />
              </span>
            </button>
            {isOpen && (
              <div
                id={`faq-panel-${i}`}
                className="border-t border-[#F59E0B]/15 px-6 py-4 text-sm leading-relaxed text-[#CBD5E1] sm:text-base"
              >
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
