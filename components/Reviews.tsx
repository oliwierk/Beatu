import Reveal from "./Reveal";
import { reviews, site } from "@/lib/site";

export default function Reviews() {
  return (
    <section className="bg-ink px-5 py-20 text-cream sm:px-8 md:py-28 lg:px-12">
      <div className="mx-auto max-w-[1680px]">
        <div className="border-t border-cream/20 pt-6">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <Reveal>
              <span className="eyebrow block text-cream/50">04 / Opinie</span>
              <h2 className="display mt-4 text-[clamp(2.1rem,7vw,4.6rem)]">
                Ocena <span className="text-carmine">{site.rating.value}</span> / 5
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <a
                href={site.googleReviews}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline text-sm text-cream/70"
              >
                {site.rating.count} opinii w Google
              </a>
            </Reveal>
          </div>
        </div>

        {/* TODO: podmień na prawdziwe opinie klientek — patrz komentarz w lib/site.ts */}
        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden bg-cream/15 md:grid-cols-3">
          {reviews.map((review, i) => (
            <Reveal key={review.quote} delay={i * 90} className="bg-ink p-8 md:p-10">
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5 text-carmine"
                fill="currentColor"
                aria-hidden
              >
                <path d="M9.5 5C6.5 6.6 5 9.2 5 12.8V19h6.2v-6.2H8.4c0-2 .6-3.4 2.4-4.5L9.5 5Zm9 0c-3 1.6-4.5 4.2-4.5 7.8V19h6.2v-6.2h-2.8c0-2 .6-3.4 2.4-4.5L18.5 5Z" />
              </svg>
              <blockquote className="mt-6 text-[0.98rem] leading-[1.8] text-cream/85">
                {review.quote}
              </blockquote>
              <p className="mt-7 text-xs tracking-[0.16em] text-cream/45 uppercase">
                {review.author} · {review.city}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
