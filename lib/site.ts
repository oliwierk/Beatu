/**
 * Jedyne źródło prawdy dla treści serwisu.
 * Zakres usług i ceny zweryfikowane w sierpniu 2026.
 */

export const site = {
  name: "Studio Urody Natalia Bogusz",
  shortName: "Natalia Bogusz",
  url: "https://studiourodynataliabogusz.pl", // TODO: podmień na docelową domenę
  description:
    "Studio Urody Natalia Bogusz — kosmetologia estetyczna, trychologia, podologia i stylizacja paznokci w Pyrzycach i Baniach. Zabiegi dobierane indywidualnie do potrzeb skóry.",
  phone: "+48 534 098 952",
  phoneHref: "tel:+48534098952",
  /** Kotwica do własnego formularza rezerwacji na stronie głównej. */
  booking: "/#rezerwacja",
  googleReviews:
    "https://www.google.com/maps/search/?api=1&query=Studio+Urody+Natalia+Bogusz+Banie",
  rating: { value: "4,8", count: 23 },
  instagram: "https://www.instagram.com/studiourodynataliabogusz/",
  instagramHandle: "@studiourodynataliabogusz",
} as const;

export type Location = {
  city: string;
  street: string;
  postal: string;
  mapQuery: string;
};

export const locations: Location[] = [
  {
    city: "Pyrzyce",
    street: "ul. Rejtana 7",
    postal: "74-200 Pyrzyce",
    mapQuery: "Rejtana 7, 74-200 Pyrzyce",
  },
  {
    city: "Banie",
    street: "ul. Targowa 22",
    postal: "74-110 Banie",
    mapQuery: "Studio Urody Natalia Bogusz, Targowa 22, 74-110 Banie",
  },
];

// TODO: Potwierdź pełny grafik tygodniowy — poniższe godziny to założenie.
export const openingHours = [
  { days: "Poniedziałek – Piątek", hours: "10:00 – 18:00" },
  { days: "Sobota", hours: "po wcześniejszym umówieniu" },
  { days: "Niedziela", hours: "nieczynne" },
];

export const nav = [
  { label: "Zabiegi", href: "/#zabiegi" },
  { label: "O mnie", href: "/#o-mnie" },
  { label: "Cennik", href: "/cennik" },
  { label: "Efekty", href: "/#efekty" },
  { label: "Kontakt", href: "/#kontakt" },
];

export type Service = {
  name: string;
  price: string;
  duration: string;
};

export type ServiceGroup = {
  id: string;
  title: string;
  lead: string;
  image: string;
  imageAlt: string;
  items: Service[];
};

/**
 * TODO: zdjęcia są tymczasowe (Unsplash). Podmień `image` na własne pliki
 * z katalogu /public — np. "/zabiegi/twarz.jpg" — i usuń remotePatterns z next.config.ts.
 */
export const serviceGroups: ServiceGroup[] = [
  {
    id: "twarz",
    title: "Zabiegi twarzy",
    lead: "Kosmetologia estetyczna oparta na diagnozie skóry — od głębokiego oczyszczania po stymulację kolagenu.",
    image:
      "https://images.unsplash.com/photo-1713085085470-fba013d67e65?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Zabieg na twarz z użyciem aparatury kosmetologicznej",
    items: [
      { name: "Stymulatory tkankowe", price: "350 – 800 zł", duration: "60 min" },
      { name: "Mezoterapia igłowa twarzy", price: "350 – 450 zł", duration: "75 min" },
      { name: "RF mikroigłowy", price: "450 – 600 zł", duration: "60 min" },
      { name: "Oczyszczanie wodorowe", price: "260 zł", duration: "75 min" },
      { name: "Fotoodmładzanie twarzy", price: "200 zł", duration: "45 min" },
      { name: "Karboksyterapia twarzy", price: "150 zł", duration: "45 min" },
    ],
  },
  {
    id: "cialo",
    title: "Zabiegi ciała",
    lead: "Ujędrnianie, modelowanie sylwetki i praca z tkanką tłuszczową w seriach dobieranych indywidualnie.",
    image:
      "https://images.unsplash.com/photo-1544717304-a2db4a7b16ee?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Kobieta po zabiegu pielęgnacyjnym ciała",
    items: [
      { name: "RF 448 Hz", price: "160 zł", duration: "30 min" },
      { name: "Karboksyterapia ud", price: "150 zł", duration: "45 min" },
      { name: "Karboksyterapia brzucha", price: "100 zł", duration: "30 min" },
    ],
  },
  {
    id: "trychologia",
    title: "Trychologia",
    lead: "Terapie skóry głowy przy wypadaniu i przerzedzeniu włosów — z realnym planem serii zabiegów.",
    image:
      "https://images.unsplash.com/photo-1688588161761-5617657f728f?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Kosmetolog przygotowany do zabiegu w rękawiczkach",
    items: [
      { name: "Mezoterapia igłowa głowy", price: "300 – 350 zł", duration: "40 min" },
      { name: "Karboksyterapia skóry głowy", price: "100 zł", duration: "50 min" },
    ],
  },
  {
    id: "laser",
    title: "Laseroterapia",
    lead: "Laser tulowy — technologia frakcyjna do przebudowy skóry, blizn i zmian barwnikowych.",
    image:
      "https://images.unsplash.com/photo-1761718209852-54ca4210183e?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Zabieg na twarz wykonywany aparaturą kosmetologiczną",
    items: [{ name: "Laser tulowy", price: "1000 zł", duration: "60 min" }],
  },
  {
    id: "oprawa-oka",
    title: "Oprawa oka",
    lead: "Naturalne podkreślenie spojrzenia — efekt utrzymujący się tygodniami, bez codziennego makijażu.",
    image:
      "https://images.unsplash.com/photo-1674049406467-824ea37c7184?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Stylizacja rzęs w gabinecie",
    items: [
      { name: "Lifting rzęs", price: "140 zł", duration: "60 min" },
      { name: "Laminacja brwi", price: "130 zł", duration: "60 min" },
    ],
  },
  {
    id: "paznokcie",
    title: "Paznokcie",
    lead: "Manicure dopracowany w każdym detalu — od klasyki po przedłużanie i mocne, trwałe wzmocnienia.",
    image:
      "https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Manicure wykonywany w gabinecie",
    items: [
      { name: "Przedłużanie paznokci", price: "200 zł", duration: "120 min" },
      { name: "Żelowanie", price: "160 zł", duration: "90 min" },
      { name: "Manicure hybrydowy", price: "140 zł", duration: "90 min" },
      { name: "Manicure klasyczny", price: "80 zł", duration: "30 min" },
    ],
  },
  {
    id: "podologia",
    title: "Podologia",
    lead: "Specjalistyczna opieka nad stopami — leczniczo, sterylnie i bez bólu.",
    image:
      "https://images.unsplash.com/photo-1519419451778-14599a49ec41?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Zabieg podologiczny — pielęgnacja stóp",
    items: [
      { name: "Zabieg podologiczny", price: "180 – 250 zł", duration: "90 min" },
      { name: "Pedicure hybrydowy", price: "120 zł", duration: "60 min" },
      { name: "Usunięcie nagniotka", price: "100 – 200 zł", duration: "60 min" },
    ],
  },
];

/** Galeria „Efekty”. TODO: podmień na realne zdjęcia z Instagrama / metamorfoz. */
export const gallery = [
  {
    src: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80",
    alt: "Zabieg pielęgnacyjny twarzy w gabinecie",
  },
  {
    src: "https://images.unsplash.com/photo-1612887390768-fb02affea7a6?auto=format&fit=crop&w=900&q=80",
    alt: "Manicure wykonywany w gabinecie — manicure hybrydowy",
  },
  {
    src: "https://images.unsplash.com/photo-1707725238063-0c54fb6963d1?auto=format&fit=crop&w=900&q=80",
    alt: "Efekt pedicure hybrydowego",
  },
  {
    src: "https://images.unsplash.com/photo-1761718210089-ba3bb5ccb54f?auto=format&fit=crop&w=900&q=80",
    alt: "Nakładanie preparatu pielęgnacyjnego na twarz",
  },
  {
    src: "https://images.unsplash.com/photo-1639629509821-c54cdd984227?auto=format&fit=crop&w=900&q=80",
    alt: "Efekt liftingu rzęs — zbliżenie oka",
  },
  {
    src: "https://images.unsplash.com/photo-1695527081782-33e110235ade?auto=format&fit=crop&w=900&q=80",
    alt: "Kosmetyki pielęgnacyjne na półce w gabinecie",
  },
];

/**
 * TODO (WAŻNE): poniższe opinie są PLACEHOLDEREM.
 * Przed publikacją zastąp je prawdziwymi opiniami klientek (np. z wizytówki Google)
 * albo usuń sekcję. Ocena 4,8/5 z 23 opinii pochodzi z wizytówki Google.
 */
export const reviews = [
  {
    quote:
      "Pierwszy raz ktoś poświęcił czas, żeby naprawdę obejrzeć moją skórę i wytłumaczyć plan zabiegów. Efekt widać po pierwszej serii.",
    author: "Opinia klientki",
    city: "Pyrzyce",
  },
  {
    quote:
      "Sterylnie, spokojnie i bez pośpiechu. Wychodzę zrelaksowana i z konkretnymi wskazówkami do pielęgnacji w domu.",
    author: "Opinia klientki",
    city: "Banie",
  },
  {
    quote:
      "Manicure trzyma się idealnie przez cztery tygodnie. Do tego szczera rozmowa o kondycji paznokci — doceniam.",
    author: "Opinia klientki",
    city: "Pyrzyce",
  },
];

export const stats = [
  { value: "4,8", label: "średnia ocena w Google" },
  { value: "2", label: "gabinety — Pyrzyce i Banie" },
  { value: "20+", label: "zabiegów w ofercie" },
];
