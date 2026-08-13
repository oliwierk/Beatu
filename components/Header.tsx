"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, LazyMotion, domAnimation, m } from "framer-motion";
import { nav, site } from "@/lib/site";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";
  /** Nagłówek leży na fotografii hero tylko na stronie głównej przed scrollem. */
  const onPhoto = isHome && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <LazyMotion features={domAnimation} strict>
      <header
        className={[
          "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,padding] duration-500",
          scrolled
            ? "border-b border-line bg-bone/85 py-4 backdrop-blur-md"
            : "border-b border-transparent py-6",
        ].join(" ")}
      >
        <div className="flex w-full items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Na desktopie logo leży na zdjęciu hero — dlatego jaśnieje,
              dopóki nagłówek nie przejdzie w stan „przyklejony”. */}
          <Link
            href="/"
            className={[
              "group flex flex-col leading-none transition-colors duration-500",
              onPhoto ? "text-ink lg:text-cream" : "text-ink",
            ].join(" ")}
            aria-label={`${site.name} — strona główna`}
          >
            <span className="font-display text-[0.72rem] tracking-[0.34em] uppercase sm:text-[0.8rem]">
              Studio Urody
            </span>
            <span
              className={[
                "mt-1 border-t pt-1 font-display text-[0.72rem] tracking-[0.34em] uppercase transition-colors duration-500 sm:text-[0.8rem]",
                onPhoto ? "border-ink lg:border-cream" : "border-ink",
                "group-hover:border-carmine group-hover:text-carmine",
              ].join(" ")}
            >
              Natalia Bogusz
            </span>
          </Link>

          <nav className="hidden items-center gap-9 lg:flex" aria-label="Główna">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="link-underline text-[0.82rem] tracking-wide text-ink-soft transition-colors duration-300 hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={site.booking}
              className="group relative overflow-hidden border border-ink px-6 py-3 text-[0.72rem] tracking-[0.2em] uppercase"
            >
              <span className="absolute inset-0 -translate-y-full bg-ink transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0" />
              <span className="relative transition-colors duration-500 group-hover:text-cream">
                Umów wizytę
              </span>
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobilne"
            className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-[6px] lg:hidden"
          >
            <span className="sr-only">{open ? "Zamknij menu" : "Otwórz menu"}</span>
            <span
              className={[
                "block h-px w-6 bg-ink transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]",
                open ? "translate-y-[3.5px] rotate-45" : "",
              ].join(" ")}
            />
            <span
              className={[
                "block h-px w-6 bg-ink transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]",
                open ? "-translate-y-[3.5px] -rotate-45" : "",
              ].join(" ")}
            />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <m.div
            id="menu-mobilne"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-bone px-6 lg:hidden"
          >
            <nav className="flex flex-col gap-1" aria-label="Menu mobilne">
              {nav.map((item, i) => (
                <m.div
                  key={item.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.06 * i + 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <Link
                    href={item.href}
                    className="display block py-2 text-[13vw] text-ink transition-colors duration-300 hover:text-carmine"
                  >
                    {item.label}
                  </Link>
                </m.div>
              ))}
            </nav>

            <m.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-12 rule pt-6"
            >
              <a
                href={site.booking}
                className="block bg-ink px-6 py-4 text-center text-[0.75rem] tracking-[0.2em] text-cream uppercase"
              >
                Umów wizytę
              </a>
              <a
                href={site.phoneHref}
                className="mt-4 block text-center text-sm text-muted"
              >
                {site.phone}
              </a>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </LazyMotion>
  );
}
