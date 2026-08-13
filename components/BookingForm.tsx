"use client";

import { useState, type FormEvent } from "react";
import Reveal from "./Reveal";
import { locations, openingHours, serviceGroups, site } from "@/lib/site";

type Status = "idle" | "sending" | "ok" | "error";

const inputBase =
  "w-full border-b border-line bg-transparent py-3 text-[0.95rem] outline-none transition-colors duration-300 placeholder:text-muted/70 focus:border-ink";

export default function BookingForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<string>("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    setStatus("sending");
    try {
      const res = await fetch("/api/rezerwacja", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = (await res.json()) as { ok?: boolean; error?: string };

      if (!res.ok || !body.ok) {
        setStatus("error");
        setMessage(
          body.error ??
            `Nie udało się wysłać zgłoszenia. Zadzwoń: ${site.phone}.`,
        );
        return;
      }

      setStatus("ok");
      form.reset();
    } catch {
      setStatus("error");
      setMessage(`Brak połączenia z serwerem. Zadzwoń: ${site.phone}.`);
    }
  }

  return (
    <section id="rezerwacja" className="bg-cream px-5 py-20 sm:px-8 md:py-28 lg:px-12">
      <div className="mx-auto max-w-[1680px]">
        <div className="rule pt-6">
          <Reveal>
            <span className="eyebrow block">05 / Rezerwacja</span>
            <h2 className="display mt-4 text-[clamp(2.1rem,7vw,4.6rem)]">
              Umów
              <br />
              <span className="text-carmine">wizytę</span>
            </h2>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="max-w-sm text-[0.95rem] leading-[1.85] text-ink-soft">
                Wypełnij formularz — odezwę się, żeby potwierdzić termin i dobrać
                zabieg do Twoich potrzeb. Jeśli wolisz od razu porozmawiać,
                zadzwoń.
              </p>

              <a
                href={site.phoneHref}
                className="display mt-8 inline-block text-[clamp(1.4rem,3vw,2rem)] transition-colors duration-500 hover:text-carmine"
              >
                {site.phone}
              </a>

              <dl className="mt-10 space-y-2 text-sm">
                {openingHours.map((h) => (
                  <div
                    key={h.days}
                    className="flex justify-between gap-6 border-b border-line pb-2"
                  >
                    <dt className="text-muted">{h.days}</dt>
                    <dd>{h.hours}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <Reveal delay={100}>
              {status === "ok" ? (
                <div className="flex min-h-[420px] flex-col items-start justify-center border border-line p-10">
                  <h3 className="display text-[clamp(1.6rem,4vw,2.6rem)]">
                    Dziękuję <span className="text-carmine">za zgłoszenie</span>
                  </h3>
                  <p className="mt-5 max-w-md text-[0.95rem] leading-[1.8] text-ink-soft">
                    Odezwę się telefonicznie, żeby potwierdzić termin. Jeśli
                    sprawa jest pilna, zadzwoń pod {site.phone}.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="link-underline mt-8 text-sm tracking-wide"
                  >
                    Wyślij kolejne zgłoszenie
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate={false} className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
                  {/* Pułapka na boty — ukryta przed użytkownikiem i czytnikami ekranu */}
                  <input
                    type="text"
                    name="firma"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="absolute h-0 w-0 opacity-0"
                  />

                  <div>
                    <label htmlFor="imie" className="eyebrow block">
                      Imię i nazwisko *
                    </label>
                    <input
                      id="imie"
                      name="imie"
                      required
                      maxLength={80}
                      autoComplete="name"
                      className={`${inputBase} mt-2`}
                      placeholder="Anna Kowalska"
                    />
                  </div>

                  <div>
                    <label htmlFor="telefon" className="eyebrow block">
                      Telefon *
                    </label>
                    <input
                      id="telefon"
                      name="telefon"
                      required
                      type="tel"
                      inputMode="tel"
                      maxLength={20}
                      autoComplete="tel"
                      className={`${inputBase} mt-2`}
                      placeholder="600 000 000"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="eyebrow block">
                      E-mail
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      maxLength={120}
                      autoComplete="email"
                      className={`${inputBase} mt-2`}
                      placeholder="anna@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="gabinet" className="eyebrow block">
                      Gabinet *
                    </label>
                    <select
                      id="gabinet"
                      name="gabinet"
                      required
                      defaultValue={locations[0].city}
                      className={`${inputBase} mt-2 appearance-none rounded-none`}
                    >
                      {locations.map((l) => (
                        <option key={l.city} value={l.city}>
                          {l.city} — {l.street}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="usluga" className="eyebrow block">
                      Zabieg
                    </label>
                    <select
                      id="usluga"
                      name="usluga"
                      defaultValue=""
                      className={`${inputBase} mt-2 appearance-none rounded-none`}
                    >
                      <option value="">Nie wiem jeszcze — proszę o dobór</option>
                      {serviceGroups.map((group) => (
                        <optgroup key={group.id} label={group.title}>
                          {group.items.map((item) => (
                            <option key={item.name} value={`${group.title}: ${item.name}`}>
                              {item.name} · {item.price}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="termin" className="eyebrow block">
                      Preferowany dzień
                    </label>
                    <input
                      id="termin"
                      name="termin"
                      type="date"
                      className={`${inputBase} mt-2`}
                    />
                  </div>

                  <div>
                    <label htmlFor="pora" className="eyebrow block">
                      Pora dnia
                    </label>
                    <select
                      id="pora"
                      name="pora"
                      defaultValue="dowolna"
                      className={`${inputBase} mt-2 appearance-none rounded-none`}
                    >
                      <option value="dowolna">Dowolna</option>
                      <option value="rano">Rano (10:00 – 12:00)</option>
                      <option value="poludnie">Południe (12:00 – 15:00)</option>
                      <option value="popoludnie">Popołudnie (15:00 – 18:00)</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="wiadomosc" className="eyebrow block">
                      Wiadomość
                    </label>
                    <textarea
                      id="wiadomosc"
                      name="wiadomosc"
                      rows={3}
                      maxLength={1200}
                      className={`${inputBase} mt-2 resize-none`}
                      placeholder="Np. problem, z którym chcesz popracować, przyjmowane leki, wcześniejsze zabiegi."
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="flex items-start gap-3 text-xs leading-relaxed text-muted">
                      <input
                        type="checkbox"
                        name="zgoda"
                        required
                        value="tak"
                        className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--color-carmine)]"
                      />
                      <span>
                        Wyrażam zgodę na kontakt telefoniczny lub mailowy w celu
                        umówienia wizyty. *
                      </span>
                    </label>
                  </div>

                  {status === "error" && (
                    <p role="alert" className="text-sm text-carmine sm:col-span-2">
                      {message}
                    </p>
                  )}

                  <div className="flex flex-col items-start gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-muted">* pola wymagane</p>
                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="group relative overflow-hidden border border-ink px-10 py-4 text-[0.72rem] tracking-[0.22em] uppercase disabled:opacity-60"
                    >
                      <span className="absolute inset-0 -translate-y-full bg-ink transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0" />
                      <span className="relative transition-colors duration-500 group-hover:text-cream">
                        {status === "sending" ? "Wysyłam…" : "Wyślij zgłoszenie"}
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
