"use client";

import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import { locations, openingHours, site } from "@/lib/site";

export default function Contact() {
  const [active, setActive] = useState(0);
  const [mapVisible, setMapVisible] = useState(false);
  const mapRef = useRef<HTMLDivElement>(null);

  // Mapa waży sporo — montujemy iframe dopiero, gdy sekcja zbliża się do ekranu.
  useEffect(() => {
    const el = mapRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMapVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "400px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const location = locations[active];

  return (
    <section id="kontakt" className="px-5 py-20 sm:px-8 md:py-28 lg:px-12">
      <div className="mx-auto max-w-[1680px]">
        <div className="rule pt-6">
          <Reveal>
            <span className="eyebrow block">06 / Kontakt</span>
            <h2 className="display mt-4 text-[clamp(2.1rem,7vw,4.6rem)]">
              Zapraszam
              <br />
              <span className="text-carmine">do gabinetu</span>
            </h2>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Reveal>
              <div
                className="flex gap-8 border-b border-line pb-4"
                role="tablist"
                aria-label="Wybierz gabinet"
              >
                {locations.map((l, i) => (
                  <button
                    key={l.city}
                    type="button"
                    role="tab"
                    aria-selected={active === i}
                    onClick={() => setActive(i)}
                    className={[
                      "relative pb-2 font-display text-sm tracking-[0.2em] uppercase transition-colors duration-300",
                      active === i ? "text-ink" : "text-muted hover:text-ink-soft",
                    ].join(" ")}
                  >
                    {l.city}
                    <span
                      className={[
                        "absolute -bottom-[17px] left-0 h-px w-full bg-carmine transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                        active === i ? "scale-x-100" : "scale-x-0",
                      ].join(" ")}
                    />
                  </button>
                ))}
              </div>
            </Reveal>

            <Reveal delay={80}>
              <address className="mt-10 space-y-10 not-italic">
                <div>
                  <span className="eyebrow block">Adres</span>
                  <p className="mt-3 text-lg leading-relaxed">
                    {location.street}
                    <br />
                    {location.postal}
                  </p>
                </div>

                <div>
                  <span className="eyebrow block">Telefon</span>
                  <a
                    href={site.phoneHref}
                    className="link-underline mt-3 inline-block text-lg"
                  >
                    {site.phone}
                  </a>
                </div>

                <div>
                  <span className="eyebrow block">Godziny otwarcia</span>
                  <dl className="mt-3 space-y-2 text-sm">
                    {openingHours.map((h) => (
                      <div key={h.days} className="flex justify-between gap-6 border-b border-line pb-2">
                        <dt className="text-muted">{h.days}</dt>
                        <dd>{h.hours}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="flex flex-wrap gap-6">
                  <a
                    href={site.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline text-sm"
                  >
                    Instagram
                  </a>
                  <a href={site.booking} className="link-underline text-sm">
                    Formularz rezerwacji
                  </a>
                </div>
              </address>
            </Reveal>

            <Reveal delay={140}>
              <a
                href={site.booking}
                className="group relative mt-10 block overflow-hidden border border-ink px-8 py-5 text-center text-[0.72rem] tracking-[0.22em] uppercase"
              >
                <span className="absolute inset-0 -translate-y-full bg-ink transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0" />
                <span className="relative transition-colors duration-500 group-hover:text-cream">
                  Umów wizytę
                </span>
              </a>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={100}>
              <div
                ref={mapRef}
                className="relative aspect-4/3 w-full overflow-hidden border border-line bg-bone-dark lg:aspect-auto lg:h-full lg:min-h-[520px]"
              >
                {mapVisible && (
                  <iframe
                    key={location.city}
                    title={`Mapa dojazdu — gabinet ${location.city}`}
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(
                      location.mapQuery,
                    )}&z=15&output=embed`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="absolute inset-0 h-full w-full grayscale-[0.85] contrast-[1.05]"
                  />
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
