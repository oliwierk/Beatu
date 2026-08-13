import type { Metadata } from "next";
import Link from "next/link";
import PriceList from "@/components/PriceList";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cennik zabiegów",
  description:
    "Pełny cennik Studia Urody Natalia Bogusz — kosmetologia estetyczna, trychologia, laseroterapia, podologia i stylizacja paznokci w Pyrzycach i Baniach.",
  alternates: { canonical: "/cennik" },
};

export default function CennikPage() {
  return (
    <div className="px-5 pt-32 pb-20 sm:px-8 md:pt-44 md:pb-28 lg:px-12">
      <div className="mx-auto max-w-[1280px]">
        <header className="rule pt-6">
          <span className="eyebrow block">Cennik</span>
          <h1 className="display mt-4 text-[clamp(2.4rem,9vw,6rem)]">
            Zabiegi
            <br />
            <span className="text-carmine">i ceny</span>
          </h1>
          <p className="mt-8 max-w-xl text-sm leading-relaxed text-muted">
            Ceny zabiegów wykonywanych w gabinetach w Pyrzycach i Baniach. Widełki
            cenowe zależą od zakresu zabiegu i preparatu — dokładną wycenę ustalamy
            po konsultacji. Termin umówisz przez formularz na stronie głównej lub telefonicznie.
          </p>
        </header>

        <div className="mt-16">
          <PriceList />
        </div>

        <Reveal className="mt-16 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Nie wiesz, który zabieg będzie właściwy? Zadzwoń — dobierzemy go razem.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href={site.phoneHref}
              className="link-underline py-4 text-[0.72rem] tracking-[0.22em] uppercase"
            >
              {site.phone}
            </a>
            <a
              href={site.booking}
              className="group relative overflow-hidden border border-ink px-9 py-4 text-[0.72rem] tracking-[0.22em] uppercase"
            >
              <span className="absolute inset-0 -translate-y-full bg-ink transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0" />
              <span className="relative transition-colors duration-500 group-hover:text-cream">
                Umów wizytę
              </span>
            </a>
          </div>
        </Reveal>

        <div className="mt-14 rule pt-6">
          <Link href="/" className="link-underline text-sm text-muted">
            ← Wróć na stronę główną
          </Link>
        </div>
      </div>
    </div>
  );
}
