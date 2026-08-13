import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { serviceGroups } from "@/lib/site";

function fromPrice(items: { price: string }[]) {
  const values = items.map((i) => Number(i.price.replace(/\s/g, "").match(/\d+/)?.[0] ?? 0));
  return Math.min(...values);
}

/** Nieregularna siatka — łamie rytm typowego szablonu 3×3. */
const SPANS = [
  "md:col-span-7",
  "md:col-span-5",
  "md:col-span-5",
  "md:col-span-7",
  "md:col-span-4",
  "md:col-span-4",
  "md:col-span-4",
];

export default function Services() {
  return (
    <section id="zabiegi" className="px-5 py-20 sm:px-8 md:py-28 lg:px-12">
      <div className="mx-auto max-w-[1680px]">
        <SectionHeading
          index="01 / Zabiegi"
          title="Co robimy"
          lead="Siedem obszarów pracy — od kosmetologii estetycznej po podologię. Każdy zabieg poprzedza rozmowa i diagnoza."
        />

        <div className="mt-14 grid grid-cols-1 gap-x-6 gap-y-14 md:grid-cols-12">
          {serviceGroups.map((group, i) => (
            <Reveal
              key={group.id}
              delay={(i % 2) * 90}
              className={`${SPANS[i] ?? "md:col-span-4"} group`}
            >
              <Link href={`/cennik#${group.id}`} className="block">
                <div className="zoom-frame relative aspect-4/5 w-full overflow-hidden bg-bone-dark md:aspect-16/11">
                  <Image
                    src={group.image}
                    alt={group.imageAlt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 42vw"
                    className="object-cover"
                  />
                </div>

                <div className="mt-5 flex items-start justify-between gap-6">
                  <div>
                    <h3 className="display text-[clamp(1.4rem,3vw,2.2rem)] transition-colors duration-500 group-hover:text-carmine">
                      {group.title}
                    </h3>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
                      {group.lead}
                    </p>
                  </div>
                  <span className="shrink-0 pt-2 text-right font-display text-xs tracking-[0.16em] text-ink-soft uppercase">
                    od {fromPrice(group.items)} zł
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16 flex justify-center">
          <Link
            href="/cennik"
            className="group relative overflow-hidden border border-ink px-9 py-4 text-[0.72rem] tracking-[0.22em] uppercase"
          >
            <span className="absolute inset-0 -translate-y-full bg-ink transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0" />
            <span className="relative transition-colors duration-500 group-hover:text-cream">
              Zobacz pełny cennik
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
