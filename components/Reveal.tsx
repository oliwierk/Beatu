"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  /** Opóźnienie startu animacji w ms — do kaskadowania elementów. */
  delay?: number;
  className?: string;
  as?: ElementType;
  id?: string;
};

/**
 * Reveal przy scrollu bez biblioteki animacji: jeden IntersectionObserver
 * przełącza atrybut, a właściwą animację robi CSS (kompozytor GPU).
 * Koszt: ~0.4 kB JS zamiast kilkudziesięciu kB.
 */
export default function Reveal({
  children,
  delay = 0,
  className,
  as: Tag = "div",
  id,
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.dataset.reveal = "in";
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.reveal = "in";
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      id={id}
      data-reveal=""
      style={{ "--reveal-delay": `${delay}ms` } as React.CSSProperties}
      className={className}
    >
      {children}
    </Tag>
  );
}
