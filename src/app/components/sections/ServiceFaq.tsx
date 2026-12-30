"use client";

import { useState } from "react";
import { Card } from "@/app/components/ui/Card";
import type { ServiceFaqItem } from "@/app/lib/services";

export function ServiceFaq({ items }: { items: ServiceFaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="mt-10 grid gap-4">
      {items.map((item, i) => {
        const isOpen = open === i;

        return (
          <Card
            key={item.q}
            className={[
              "p-5 transition-all",
              isOpen
                ? "bg-[rgb(var(--muted))]"
                : "hover:bg-[rgb(var(--muted))]/60",
            ].join(" ")}
          >
            <button
              type="button"
              id={`service-faq-trigger-${i}`}
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
              aria-expanded={isOpen}
              aria-controls={`service-faq-panel-${i}`}
            >
              <h3 className="font-semibold">{item.q}</h3>
              <span
                className={[
                  "text-xl transition-transform",
                  isOpen ? "rotate-45" : "",
                ].join(" ")}
                aria-hidden
              >
                +
              </span>
            </button>

            <div
              id={`service-faq-panel-${i}`}
              role="region"
              aria-labelledby={`service-faq-trigger-${i}`}
              aria-hidden={!isOpen}
              className={[
                "grid transition-[grid-template-rows,opacity] duration-200 ease-out",
                isOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0",
              ].join(" ")}
            >
              <div className="overflow-hidden">
                <p className="pt-4 text-sm leading-relaxed text-[rgb(var(--muted-foreground))]">
                  {item.a}
                </p>
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
