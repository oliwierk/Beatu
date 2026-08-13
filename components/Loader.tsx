"use client";

import { useEffect, useState } from "react";

const MIN_VISIBLE = 900; // żeby ekran nie mrugnął przy szybkim łączu
const MAX_VISIBLE = 4500; // twardy limit — strona nigdy nie zostaje pod kurtyną

/**
 * Ekran ładowania z logo. Renderuje się już w HTML z serwera (bez migotania),
 * czeka na fonty i pierwszy komplet zdjęć, po czym podnosi się jak kurtyna.
 * Klasa `is-ready` na <html> odblokowuje scroll i odpala animacje nagłówka hero,
 * dzięki czemu hero „wjeżdża” dopiero wtedy, gdy widz je zobaczy.
 */
export default function Loader() {
  const [exiting, setExiting] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const root = document.documentElement;

    // Powrót w tej samej sesji — inline script w <head> już oznaczył stronę.
    if (root.classList.contains("is-loaded")) {
      root.classList.add("is-ready");
      setGone(true);
      return;
    }

    const startedAt = performance.now();
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;

      const wait = Math.max(0, MIN_VISIBLE - (performance.now() - startedAt));
      window.setTimeout(() => {
        root.classList.add("is-ready");
        try {
          sessionStorage.setItem("snb:loaded", "1");
        } catch {
          /* tryb prywatny — trudno, ekran po prostu pokaże się ponownie */
        }
        setExiting(true);
        window.setTimeout(() => setGone(true), 1000);
      }, wait);
    };

    const pageLoaded = new Promise<void>((resolve) => {
      if (document.readyState === "complete") return resolve();
      window.addEventListener("load", () => resolve(), { once: true });
    });

    const fontsLoaded = document.fonts
      ? document.fonts.ready.then(() => undefined)
      : Promise.resolve();

    Promise.all([pageLoaded, fontsLoaded]).then(finish);
    const hardStop = window.setTimeout(finish, MAX_VISIBLE);

    return () => window.clearTimeout(hardStop);
  }, []);

  if (gone) return null;

  return (
    <div
      className={`loader${exiting ? " loader--out" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="Trwa ładowanie strony"
    >
      <div className="loader__inner">
        <span className="loader__line">
          <span>Studio Urody</span>
        </span>
        <span className="loader__line loader__line--rule">
          <span>Natalia Bogusz</span>
        </span>

        <span className="loader__bar" aria-hidden>
          <span />
        </span>
      </div>
    </div>
  );
}
