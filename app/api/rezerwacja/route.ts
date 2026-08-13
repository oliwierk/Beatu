import { NextResponse } from "next/server";
import { locations, site } from "@/lib/site";

/**
 * Obsługa własnego formularza rezerwacji.
 *
 * Wysyłka maila działa przez Resend (bez dodatkowych zależności — zwykły fetch).
 * Wymagane zmienne środowiskowe:
 *   RESEND_API_KEY   — klucz z resend.com
 *   BOOKING_TO       — adres, na który mają trafiać zgłoszenia
 *   BOOKING_FROM     — nadawca zweryfikowany w Resend, np. "Strona <rezerwacje@twojadomena.pl>"
 *
 * Bez konfiguracji: w dev zgłoszenie ląduje w logach serwera (żeby dało się testować),
 * a na produkcji endpoint zwraca błąd — lepiej pokazać klientce telefon
 * niż udawać, że zgłoszenie dotarło.
 */

export const runtime = "nodejs";

type Payload = Record<string, unknown>;

const str = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

export async function POST(request: Request) {
  let body: Payload;
  try {
    body = (await request.json()) as Payload;
  } catch {
    return NextResponse.json({ ok: false, error: "Nieprawidłowe dane." }, { status: 400 });
  }

  // Honeypot — boty wypełniają ukryte pole, ludzie nie.
  if (str(body.firma, 100)) {
    return NextResponse.json({ ok: true });
  }

  const imie = str(body.imie, 80);
  const telefon = str(body.telefon, 20);
  const email = str(body.email, 120);
  const gabinet = str(body.gabinet, 40);
  const usluga = str(body.usluga, 120);
  const termin = str(body.termin, 20);
  const pora = str(body.pora, 20);
  const wiadomosc = str(body.wiadomosc, 1200);
  const zgoda = str(body.zgoda, 10) === "tak";

  const errors: string[] = [];
  if (imie.length < 3) errors.push("Podaj imię i nazwisko.");
  if (telefon.replace(/\D/g, "").length < 9) errors.push("Podaj poprawny numer telefonu.");
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.push("Podaj poprawny e-mail.");
  if (!locations.some((l) => l.city === gabinet)) errors.push("Wybierz gabinet.");
  if (!zgoda) errors.push("Potrzebna jest zgoda na kontakt.");

  if (errors.length) {
    return NextResponse.json({ ok: false, error: errors.join(" ") }, { status: 422 });
  }

  const lines = [
    `Imię i nazwisko: ${imie}`,
    `Telefon: ${telefon}`,
    `E-mail: ${email || "—"}`,
    `Gabinet: ${gabinet}`,
    `Zabieg: ${usluga || "do doboru"}`,
    `Preferowany dzień: ${termin || "—"}`,
    `Pora dnia: ${pora || "—"}`,
    "",
    `Wiadomość: ${wiadomosc || "—"}`,
  ];

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.BOOKING_TO;
  const from = process.env.BOOKING_FROM;

  if (!apiKey || !to || !from) {
    if (process.env.NODE_ENV !== "production") {
      console.info(`[rezerwacja] (brak konfiguracji maila — tryb dev)\n${lines.join("\n")}`);
      return NextResponse.json({ ok: true, delivered: false });
    }
    console.error("[rezerwacja] Brak RESEND_API_KEY / BOOKING_TO / BOOKING_FROM.");
    return NextResponse.json(
      {
        ok: false,
        error: `Formularz jest chwilowo niedostępny. Zadzwoń: ${site.phone}.`,
      },
      { status: 503 },
    );
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email || undefined,
        subject: `Nowa rezerwacja — ${imie} (${gabinet})`,
        text: lines.join("\n"),
      }),
    });

    if (!res.ok) {
      console.error("[rezerwacja] Resend odrzucił wysyłkę:", res.status, await res.text());
      return NextResponse.json(
        { ok: false, error: `Nie udało się wysłać zgłoszenia. Zadzwoń: ${site.phone}.` },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true, delivered: true });
  } catch (error) {
    console.error("[rezerwacja] Błąd wysyłki:", error);
    return NextResponse.json(
      { ok: false, error: `Nie udało się wysłać zgłoszenia. Zadzwoń: ${site.phone}.` },
      { status: 502 },
    );
  }
}
