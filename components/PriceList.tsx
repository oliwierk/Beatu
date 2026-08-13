"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import { serviceGroups } from "@/lib/site";

export default function PriceList() {
  const [open, setOpen] = useState<string | null>(serviceGroups[0]?.id ?? null);

  return (
    <div className="border-t border-line">
      {serviceGroups.map((group, i) => {
        const isOpen = open === group.id;
        return (
          <Reveal key={group.id} delay={i * 40} id={group.id} as="section">
            <div className="border-b border-line">
              <h2>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : group.id)}
                  aria-expanded={isOpen}
                  aria-controls={`panel-${group.id}`}
                  className="group flex w-full items-baseline justify-between gap-6 py-7 text-left"
                >
                  <span className="flex items-baseline gap-5">
                    <span className="font-display text-xs tracking-[0.2em] text-muted tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={[
                        "display text-[clamp(1.5rem,4.6vw,2.8rem)] transition-colors duration-500",
                        isOpen ? "text-carmine" : "group-hover:text-carmine",
                      ].join(" ")}
                    >
                      {group.title}
                    </span>
                  </span>

                  <span
                    className="relative mt-2 h-3 w-3 shrink-0"
                    aria-hidden
                  >
                    <span className="absolute top-1/2 left-0 h-px w-3 -translate-y-1/2 bg-ink" />
                    <span
                      className={[
                        "absolute top-0 left-1/2 h-3 w-px -translate-x-1/2 bg-ink transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                        isOpen ? "scale-y-0" : "scale-y-100",
                      ].join(" ")}
                    />
                  </span>
                </button>
              </h2>

              <div
                id={`panel-${group.id}`}
                className="grid transition-[grid-template-rows] duration-600 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
              >
                <div className="overflow-hidden">
                  <div className="pb-10">
                    <p className="max-w-xl text-sm leading-relaxed text-muted">
                      {group.lead}
                    </p>
                    <ul className="mt-7 max-w-3xl">
                      {group.items.map((item) => (
                        <li
                          key={item.name}
                          className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line/70 py-4 last:border-b-0"
                        >
                          <span className="text-[0.98rem]">{item.name}</span>
                          <span className="flex items-baseline gap-6">
                            <span className="text-xs tracking-wide text-muted tabular-nums">
                              {item.duration}
                            </span>
                            <span className="font-display text-sm tracking-[0.08em] tabular-nums">
                              {item.price}
                            </span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
