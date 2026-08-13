const WORDS = [
  "Kosmetologia estetyczna",
  "Trychologia",
  "Laser tulowy",
  "Podologia",
  "Mezoterapia igłowa",
  "Stylizacja paznokci",
  "Karboksyterapia",
  "Oprawa oka",
];

export default function Marquee() {
  return (
    <section
      className="rule border-b border-line py-5 overflow-hidden"
      aria-hidden
    >
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {WORDS.map((word) => (
              <span
                key={`${copy}-${word}`}
                className="flex items-center font-display text-[0.78rem] tracking-[0.24em] whitespace-nowrap text-ink-soft uppercase"
              >
                {word}
                <span className="mx-8 inline-block h-1 w-1 rotate-45 bg-carmine" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
