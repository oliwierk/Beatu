import Link from "next/link";
import { locations, nav, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-ink px-5 pt-16 pb-8 text-cream sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1680px]">
        <div className="grid grid-cols-1 gap-10 border-b border-cream/15 pb-14 md:grid-cols-4">
          <div className="md:col-span-2">
            <p className="display text-[clamp(1.8rem,5vw,3.2rem)]">
              Studio Urody
              <br />
              <span className="text-carmine">Natalia Bogusz</span>
            </p>
            <a
              href={site.phoneHref}
              className="link-underline mt-6 inline-block text-sm text-cream/70"
            >
              {site.phone}
            </a>
          </div>

          <nav aria-label="Stopka" className="flex flex-col gap-3">
            <span className="eyebrow text-cream/40">Nawigacja</span>
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="link-underline w-fit text-sm text-cream/75"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-3">
            <span className="eyebrow text-cream/40">Gabinety</span>
            {locations.map((l) => (
              <p key={l.city} className="text-sm leading-relaxed text-cream/75">
                {l.city}
                <br />
                <span className="text-cream/50">{l.street}</span>
              </p>
            ))}
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline mt-2 w-fit text-sm text-cream/75"
            >
              {site.instagramHandle}
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-7 text-xs text-cream/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. Wszelkie prawa zastrzeżone.
          </p>
          <a href={site.booking} className="link-underline w-fit">
            Umów wizytę
          </a>
        </div>
      </div>
    </footer>
  );
}
