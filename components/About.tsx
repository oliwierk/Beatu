import Image from "next/image";
import Reveal from "./Reveal";
import { site, stats } from "@/lib/site";

export default function About() {
  return (
    <section id="o-mnie" className="bg-cream px-5 py-20 sm:px-8 md:py-32 lg:px-12">
      <div className="mx-auto grid max-w-[1680px] grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <div className="relative aspect-3/4 w-full overflow-hidden bg-bone-dark">
            {/* TODO: podmień na portret Natalii (np. /public/natalia.jpg) */}
            <Image
              src="https://images.unsplash.com/photo-1688588162416-f7a7e726e0bf?auto=format&fit=crop&w=1000&q=80"
              alt="Kosmetolog podczas pracy w gabinecie — zdjęcie poglądowe"
              fill
              loading="lazy"
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <div className="lg:col-span-7 lg:pt-6">
          <Reveal>
            <span className="eyebrow block">02 / O mnie</span>
            <h2 className="display mt-5 text-[clamp(2rem,6vw,4.4rem)]">
              Natalia
              <br />
              <span className="text-carmine">Bogusz</span>
            </h2>
          </Reveal>

          <Reveal delay={100}>
            {/* TODO: zastąp własnym biogramem — poniższy tekst jest propozycją redakcyjną. */}
            <div className="mt-8 max-w-xl space-y-5 text-[0.95rem] leading-[1.85] text-ink-soft">
              <p>
                Prowadzę dwa gabinety — w Pyrzycach i w Baniach. Zajmuję się
                kosmetologią estetyczną, trychologią, podologią i stylizacją
                paznokci, ale najważniejsza jest dla mnie jedna rzecz: żeby zabieg
                miał sens akurat dla Ciebie.
              </p>
              <p>
                Dlatego każdą wizytę zaczynam od rozmowy i oceny stanu skóry. Zamiast
                sprzedawać pojedyncze zabiegi, układam plan — czasem na jedną wizytę,
                czasem na serię rozłożoną w czasie. Mówię wprost, czego się spodziewać
                i kiedy efekt będzie widoczny.
              </p>
              <p>
                Pracuję na sprawdzonych technologiach i sterylnym sprzęcie. Bez
                obietnic bez pokrycia — za to z pełną informacją o przeciwwskazaniach
                i pielęgnacji domowej po zabiegu.
              </p>
            </div>
          </Reveal>

          <Reveal delay={180}>
            <dl className="mt-12 grid grid-cols-1 gap-px overflow-hidden border border-line bg-line sm:grid-cols-3">
              {stats.map((s) => (
                <div key={s.label} className="bg-cream px-6 py-7">
                  <dt className="display text-[2.4rem] text-carmine">{s.value}</dt>
                  <dd className="mt-2 text-xs leading-relaxed tracking-wide text-muted">
                    {s.label}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={220}>
            <a
              href={site.booking}
              className="link-underline mt-10 inline-flex items-center gap-3 text-sm tracking-wide"
            >
              Umów wizytę
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                aria-hidden
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
