import Image from "next/image";
import HeroCollage from "./HeroCollage";
import { site } from "@/lib/site";

const HERO_IMAGE =
  // TODO: podmień na własne zdjęcie z gabinetu (np. /public/hero.jpg)
  "https://images.unsplash.com/photo-1552693673-1bf958298935?auto=format&fit=crop&w=1600&q=80";

export default function Hero() {
  return (
    <section className="relative pt-20 lg:pt-0">
      <div className="grid min-h-[92svh] grid-cols-1 lg:min-h-svh lg:grid-cols-[47%_53%]">
        {/* Kadr zdjęciowy — na mobile nad tekstem, na desktopie do pełnej wysokości */}
        <div className="relative h-[52svh] w-full lg:h-full">
          <Image
            src={HERO_IMAGE}
            alt="Zabieg pielęgnacyjny twarzy w Studiu Urody Natalia Bogusz"
            fill
            priority
            fetchPriority="high"
            sizes="(max-width: 1024px) 100vw, 47vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-ink/5" aria-hidden />
          {/* Przyciemnienie pod nagłówkiem — wyłącznie dla czytelności logo na zdjęciu */}
          <div
            className="absolute inset-x-0 top-0 hidden h-40 bg-linear-to-b from-ink/45 to-transparent lg:block"
            aria-hidden
          />
        </div>

        {/* Panel typograficzny */}
        <div className="relative flex flex-col justify-center px-5 pt-16 pb-20 sm:px-8 lg:px-12 lg:pt-32">
          <h1 className="display text-right text-[clamp(2.6rem,10.5vw,7.4rem)] lg:text-[clamp(3.4rem,6.4vw,7.9rem)]">
            <span className="line-mask" style={{ "--line-delay": "80ms" } as React.CSSProperties}>
              <span className="text-carmine">Twoja skóra</span>
            </span>
            <span className="line-mask" style={{ "--line-delay": "190ms" } as React.CSSProperties}>
              <span className="text-ink">zasługuje</span>
            </span>
            <span className="line-mask" style={{ "--line-delay": "300ms" } as React.CSSProperties}>
              <span className="text-carmine">na więcej</span>
            </span>
          </h1>

          <HeroCollage />

          {/* z-10: kadry kolażu przesuwają się przy scrollu i nie mogą zasłonić treści */}
          <div className="relative z-10 mt-10 flex flex-col items-end gap-7 lg:mt-14">
            <p className="max-w-xs text-right text-sm leading-relaxed text-muted">
              Kosmetologia estetyczna, trychologia i podologia.
              <br />
              Każdy zabieg dobieram po diagnozie skóry.
            </p>

            <a
              href={site.booking}
              className="group relative flex h-24 w-24 items-center justify-center rounded-full bg-ink text-cream transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 sm:h-28 sm:w-28"
            >
              <span
                className="absolute -right-2 h-full w-full rounded-full border border-ink transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
                aria-hidden
              />
              <svg
                viewBox="0 0 24 24"
                className="relative h-6 w-6 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-hover:-translate-y-1"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.25"
                aria-hidden
              >
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
              <span className="sr-only">Przejdź do formularza rezerwacji</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
