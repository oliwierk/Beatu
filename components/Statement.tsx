import Reveal from "./Reveal";

export default function Statement() {
  return (
    <section className="relative overflow-hidden px-5 py-24 sm:px-8 md:py-36">
      {/* Cienka, rysowana krzywa łącząca hero z treścią — detal, nie ozdobnik AI */}
      <svg
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[900px] -translate-x-1/2 text-line"
        viewBox="0 0 900 300"
        fill="none"
        aria-hidden
      >
        <path
          d="M760 0C760 120 520 150 380 190 240 230 160 250 120 300"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>

      <Reveal className="relative mx-auto max-w-4xl text-center">
        <p className="display text-[clamp(1.5rem,4.6vw,3.1rem)] leading-[1.08]">
          Zabiegi dopasowane do tego,
          <br className="hidden sm:block" /> czego naprawdę potrzebuje Twoja skóra.
          <br />
          <span className="text-carmine">Bez kompromisów i bez pośpiechu.</span>
        </p>
      </Reveal>
    </section>
  );
}
