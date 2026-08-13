# Dokument Wymagań Produktowych (PRD)

**Projekt:** Strona internetowa „Studio Urody Natalia Bogusz”
**Wersja:** 1.0

## 1. Cel projektu

Stworzenie nowoczesnej, ultraszybkiej i konwertującej strony internetowej dla salonu kosmetycznego „Studio Urody Natalia Bogusz” (Pyrzyce). Strona ma pełnić funkcję reprezentacyjną, budować zaufanie, prezentować portfolio (powiązanie z Instagramem) oraz kierować ruch bezpośrednio do systemu rezerwacji Saloner.

## 2. Grupa docelowa

- Obecne klientki salonu szukające pełnej rozpiski usług i cennika.
- Nowe klientki z Pyrzyc i okolic, poszukujące profesjonalnych usług kosmetycznych, trafiające na stronę z wyszukiwarki Google lub mediów społecznościowych.

## 3. Wymagania technologiczne (Stack)

- **Framework główny:** Next.js – wymóg absolutny. Wybrany jako najbardziej wydajna technologia na rynku (Server-Side Rendering / Static Site Generation), zapewniająca błyskawiczne ładowanie stron, doskonałe wyniki w Google PageSpeed Insights (Core Web Vitals) i najwyższej klasy SEO.
- **Styling & Animacje:** Tailwind CSS (lub podobne rozwiązanie) + biblioteka do płynnych, nowoczesnych animacji (np. Framer Motion lub GSAP).
- **Hosting:** Vercel (rekomendowany dla Next.js) dla zapewnienia maksymalnej wydajności i stabilności.

## 4. Wytyczne UI/UX i Design

_(Uwaga: Konkretne linki referencyjne do designu zostaną dostarczone osobno, poniżej znajdują się żelazne zasady ogólne)._

- **Styl:** Modern design, minimalistyczny, czysty (clean layout) z dużą ilością przestrzeni (white space).
- **Animacje:** Zastosowanie płynnych, wysmakowanych animacji (np. delikatne fade-in, reveal przy scrollowaniu, płynne przejścia między podstronami), które nadają stronie charakteru premium, ale nie obciążają wydajności.
- **Czego UNIKAĆ (Złota zasada):** Całkowity zakaz stosowania powtarzalnych, sztampowych elementów w stylu „AI design”. Obejmuje to w szczególności:
  - Brak jaskrawych, „sztucznych” gradientów w tłach i tekstach.
  - Brak podłużnych pasków/pigułek (tzw. „pill badges” / „tags”) z tekstem umieszczanych bezpośrednio nad nagłówkami sekcji.
  - Projekt ma wyglądać naturalnie, jak praca doświadczonego projektanta, a nie generyczny szablon z generatora.

## 5. Architektura informacji (Struktura strony)

**Typ układu:** Single Page Application (One-pager) z płynnym scrollowaniem LUB lekka strona Multi-page (w zależności od objętości treści).

- **Sekcja Hero:** wysokiej jakości zdjęcie/wideo w tle (lub czysty, nowoczesny układ typograficzny), główne hasło (Value Proposition), główny przycisk CTA „Umów wizytę” (link do profilu na Saloner.pl).
- **O nas / O mnie:** krótka informacja o Natalii Bogusz, doświadczeniu i podejściu do klientek.
- **Usługi i Cennik:** przejrzysta lista głównych kategorii usług, przycisk przekierowujący do pełnego cennika na Saloner.
- **Portfolio (Instagram):** sekcja zaciągająca najnowsze posty z profilu @studiourodynataliabogusz lub estetyczna galeria wyselekcjonowanych zdjęć z przyciskiem „Obserwuj na Instagramie”.
- **Kontakt:** dane adresowe (Pyrzyce), godziny otwarcia, integracja z Mapami Google, odnośniki do social mediów oraz link do rezerwacji Saloner.

## 6. Wymagania niefunkcjonalne

- **Mobile First:** szacunkowo 80–90% ruchu ze smartfonów. Interfejs mobilny musi być perfekcyjnie dopracowany.
- **Wydajność:** ładowanie poniżej 1.5 s. Next.js + optymalizacja obrazów (WebP/AVIF).
- **SEO:** dynamiczne tagi meta, semantyczny HTML5, poprawna struktura nagłówków (H1, H2), pozycjonowanie lokalne („salon kosmetyczny Pyrzyce”, „Natalia Bogusz Pyrzyce”).
- **Dostępność:** kontrast, tagi alt, przyjazność dla czytników ekranu.
