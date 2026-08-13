"use client";

import Image from "next/image";
import {
  LazyMotion,
  domAnimation,
  m,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

const SHADOW = "0 18px 50px -28px rgba(22,24,29,0.55)";

/**
 * Dwa nachylone kadry przy nagłówku hero. Podczas scrollowania rozjeżdżają się
 * na boki — transformy idą przez sprężynę, żeby ruch był miękki, i liczą się
 * wyłącznie na kompozytorze (transform), więc nie wywołują relayoutu.
 */
export default function HeroCollage() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();

  const spring = { stiffness: 90, damping: 24, mass: 0.6 };
  const range = [0, 760];

  const leftX = useSpring(useTransform(scrollY, range, [0, -300]), spring);
  const leftY = useSpring(useTransform(scrollY, range, [0, -70]), spring);
  const leftRotate = useSpring(useTransform(scrollY, range, [-6, -13]), spring);

  const rightX = useSpring(useTransform(scrollY, range, [0, 200]), spring);
  const rightY = useSpring(useTransform(scrollY, range, [0, 120]), spring);
  const rightRotate = useSpring(useTransform(scrollY, range, [3, 10]), spring);

  const still = { x: 0, y: 0 };

  return (
    <LazyMotion features={domAnimation} strict>
      <div className="pointer-events-none relative mt-10 hidden h-56 lg:block" aria-hidden>
        <m.div
          style={
            reduce
              ? { ...still, rotate: -6, boxShadow: SHADOW }
              : { x: leftX, y: leftY, rotate: leftRotate, boxShadow: SHADOW }
          }
          className="absolute -left-24 top-0 h-44 w-72 overflow-hidden xl:-left-40 xl:h-52 xl:w-88"
        >
          <Image
            src="https://images.unsplash.com/photo-1695527081782-33e110235ade?auto=format&fit=crop&w=800&q=75"
            alt=""
            fill
            loading="eager"
            sizes="352px"
            className="object-cover"
          />
        </m.div>

        <m.div
          style={
            reduce
              ? { ...still, rotate: 3, boxShadow: SHADOW }
              : { x: rightX, y: rightY, rotate: rightRotate, boxShadow: SHADOW }
          }
          className="absolute left-24 top-20 h-40 w-64 overflow-hidden xl:left-32 xl:h-48 xl:w-80"
        >
          <Image
            src="https://images.unsplash.com/photo-1761718210089-ba3bb5ccb54f?auto=format&fit=crop&w=800&q=75"
            alt=""
            fill
            loading="eager"
            sizes="320px"
            className="object-cover"
          />
        </m.div>
      </div>
    </LazyMotion>
  );
}
