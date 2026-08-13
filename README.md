# Studio Urody Natalia Bogusz — strona internetowa

Realizacja wg [PRD.md](./PRD.md). Next.js 16 (App Router, Turbopack) + Tailwind CSS 4 + Framer Motion.

## Uruchomienie

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Struktura

```
app/
  layout.tsx           # metadata, fonty, JSON-LD (BeautySalon), header/footer
  page.tsx             # one-pager: hero → manifest → usługi → o mnie → efekty → opinie → rezerwacja → kontakt
  api/rezerwacja/      # obsługa własnego formularza rezerwacji
  cennik/page.tsx      # pełny cennik (osobna podstrona, płynne przejście)
  opengraph-image.tsx  # obrazek OG generowany w buildzie
  sitemap.ts, robots.ts
components/            # sekcje + Reveal (scroll animacje) + PageTransition + Loader
lib/site.ts            # JEDYNE źródło treści: dane kontaktowe, usługi, ceny, galeria
```

## Formularz rezerwacji

Rezerwacja idzie przez własny formularz (`components/BookingForm.tsx` → `POST /api/rezerwacja`) —
bez zewnętrznych systemów. Wysyłka maila działa przez Resend, zwykłym `fetch`, bez dodatkowych paczek.

Zmienne środowiskowe (`.env.local`, a na Vercelu w ustawieniach projektu):

```
RESEND_API_KEY=re_...
BOOKING_TO=kontakt@twojadomena.pl
BOOKING_FROM=Strona <rezerwacje@twojadomena.pl>
```

Bez tych zmiennych: w `dev` zgłoszenie ląduje w logach serwera (żeby dało się testować),
a na produkcji endpoint zwraca 503 i formularz pokazuje numer telefonu — świadomie, żeby
zgłoszenie nigdy nie zginęło po cichu. **Skonfiguruj to przed publikacją.**

Zabezpieczenia: honeypot, walidacja po stronie serwera, limity długości pól, wymagana zgoda na kontakt.
Warto dołożyć rate limiting (np. Vercel WAF / Upstash), jeśli pojawi się spam.

## Decyzje techniczne

- **Animacje scrollowania bez biblioteki** — `components/Reveal.tsx` używa jednego
  `IntersectionObserver`, a samą animację robi CSS (kompozytor GPU). Framer Motion
  (ładowany przez `LazyMotion` + `domAnimation`, czyli tylko potrzebny podzbiór) obsługuje
  wyłącznie menu mobilne i przejścia między podstronami.
- **Obrazy** — `next/image` z AVIF/WebP, `priority` tylko na kadrze hero, reszta lazy.
- **Mapa Google** — iframe montowany dopiero, gdy sekcja zbliża się do ekranu (400 px zapasu),
  żeby nie obciążać pierwszego renderu.
- **Ekran ładowania** (`components/Loader.tsx`) — renderuje się już w HTML z serwera, czeka na
  fonty i pierwszy komplet zdjęć (max 4,5 s), po czym podnosi się jak kurtyna. Klasa `is-ready`
  na `<html>` odblokowuje scroll i dopiero wtedy odpala animację nagłówka hero. Powrót w tej samej
  sesji pomija kurtynę (flaga w `sessionStorage` czytana inline przed pierwszym malowaniem).
- **Parallax kolażu** (`components/HeroCollage.tsx`) — dwa kadry rozjeżdżają się na boki przy
  scrollowaniu; `useScroll` + `useSpring` na samych transformach, więc bez relayoutu.
- **Reduced motion** — wszystkie animacje wyłączają się przy `prefers-reduced-motion: reduce`.
- **Zero „AI designu”** — brak dekoracyjnych gradientów i „pigułek” nad nagłówkami; sekcje
  rozdzielają hairline'y i numeracja porządkowa. Jedyny gradient to półprzezroczyste
  przyciemnienie pod logo na zdjęciu hero (czytelność).

## Co trzeba uzupełnić przed publikacją (szukaj `TODO` w kodzie)

1. **Zdjęcia** — wszystkie kadry to tymczasowe zdjęcia z Unsplash. Podmień na własne
   (`/public`), a potem usuń `remotePatterns` z `next.config.ts`.
2. **Opinie** — `reviews` w `lib/site.ts` to placeholder. Wstaw prawdziwe opinie albo usuń sekcję.
3. **Godziny otwarcia** — grafik tygodniowy w `openingHours` to założenie; potwierdź go
   (trafia też do JSON-LD).
4. **Domena** — `site.url` w `lib/site.ts` (wpływa na canonical, sitemap, OG).
5. **Biogram** — tekst w `components/About.tsx` jest propozycją redakcyjną do akceptacji.
6. **Ocena** — sekcja opinii pokazuje 4,8/5 z 23 opinii (wizytówka Google, stan sierpień 2026).
   Wartość siedzi w `site.rating` i trafia też do JSON-LD — aktualizuj razem z wizytówką.
7. **Mail rezerwacji** — patrz sekcja „Formularz rezerwacji” powyżej.

## Deploy

Vercel: import repo → framework wykrywany automatycznie → `NEXT_PUBLIC` nie jest potrzebny.
Po podpięciu domeny zaktualizuj `site.url`.
# Beatu
