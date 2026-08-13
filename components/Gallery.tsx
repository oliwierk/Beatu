import Image from "next/image";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { gallery, site } from "@/lib/site";

export default function Gallery() {
  return (
    <section id="efekty" className="px-5 py-20 sm:px-8 md:py-28 lg:px-12">
      <div className="mx-auto max-w-[1680px]">
        <SectionHeading
          index="03 / Efekty"
          title="Prace i metamorfozy"
          lead={`Najnowsze realizacje publikuję na bieżąco na Instagramie ${site.instagramHandle}.`}
        />

        <div className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
          {gallery.map((item, i) => (
            <Reveal key={item.src} delay={(i % 3) * 80}>
              <div className="zoom-frame relative aspect-4/5 w-full overflow-hidden bg-bone-dark">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 flex justify-center">
          <a
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline inline-flex items-center gap-3 font-display text-sm tracking-[0.18em] uppercase"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.3"
              aria-hidden
            >
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
            </svg>
            Obserwuj na Instagramie
          </a>
        </Reveal>
      </div>
    </section>
  );
}
