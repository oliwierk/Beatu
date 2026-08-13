import Reveal from "./Reveal";

type Props = {
  index: string;
  title: string;
  lead?: string;
  align?: "left" | "right";
};

/**
 * Nagłówek sekcji: numer porządkowy + hairline + duża typografia.
 * Świadomie bez „pigułek”/badge'y nad nagłówkiem.
 */
export default function SectionHeading({
  index,
  title,
  lead,
  align = "left",
}: Props) {
  return (
    <div className="rule pt-6">
      <div
        className={[
          "flex flex-col gap-6 md:flex-row md:items-end md:justify-between",
          align === "right" ? "md:flex-row-reverse" : "",
        ].join(" ")}
      >
        <Reveal className="max-w-3xl">
          <span className="eyebrow block">{index}</span>
          <h2 className="display mt-4 text-[clamp(2.1rem,7vw,4.6rem)]">{title}</h2>
        </Reveal>
        {lead && (
          <Reveal delay={120} className="max-w-sm">
            <p className="text-sm leading-relaxed text-muted md:text-right">{lead}</p>
          </Reveal>
        )}
      </div>
    </div>
  );
}
