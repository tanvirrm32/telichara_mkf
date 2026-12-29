"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

export type HeroSlide = {
  src: string;
  caption: string;
  quote: string;
};

export default function HeroCarousel({
  slides: inputSlides,
  alt,
}: {
  slides: HeroSlide[];
  alt: string;
}) {
  const slides = inputSlides.filter(
    (s, i) => s.src && inputSlides.findIndex((x) => x.src === s.src) === i
  );
  const [index, setIndex] = useState(0);
  // `shown` lags `index` while the old caption/quote animates out.
  const [shown, setShown] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [paused, setPaused] = useState(false);
  const reducedMotion = useRef(false);
  const swapTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const indexRef = useRef(0);

  useEffect(() => {
    reducedMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return () => {
      if (swapTimer.current) clearTimeout(swapTimer.current);
    };
  }, []);

  const goTo = useCallback(
    (next: number) => {
      if (next === indexRef.current || slides.length < 2) return;
      indexRef.current = next;
      setIndex(next);
      if (swapTimer.current) clearTimeout(swapTimer.current);
      if (reducedMotion.current) {
        setShown(next);
        setLeaving(false);
        return;
      }
      // Fade/slide the old text down and out, then swap in the new text.
      setLeaving(true);
      swapTimer.current = setTimeout(() => {
        setShown(next);
        setLeaving(false);
      }, 380);
    },
    [slides.length]
  );

  useEffect(() => {
    if (paused || slides.length < 2) return;
    const id = setInterval(() => {
      if (reducedMotion.current || document.hidden) return;
      goTo((indexRef.current + 1) % slides.length);
    }, 4000);
    return () => clearInterval(id);
  }, [paused, slides.length, goTo]);

  const text = slides[shown] ?? slides[0];
  const textState = leaving
    ? "translate-y-3 opacity-0"
    : "translate-y-0 opacity-100";

  return (
    <div
      className="fade-up fade-up-1 relative min-h-[380px] overflow-hidden rounded-[1.75rem] shadow-xl shadow-deep/15 sm:min-h-[500px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label={alt}
    >
      {slides.map((slide, i) => (
        <Image
          key={i}
          src={slide.src}
          unoptimized={slide.src.startsWith("data:")}
          alt={i === index ? alt : ""}
          aria-hidden={i !== index}
          fill
          priority={i === 0}
          className={`object-cover grayscale transition-opacity duration-1000 ease-in-out ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
          sizes="(max-width:1024px) 100vw, 50vw"
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-7">
        <div className="flex min-h-[7.25rem] flex-col justify-end sm:min-h-[8rem]" aria-live="polite">
          <p
            className={`text-sm font-extrabold text-gold-2 transition-all duration-500 ease-out ${textState} ${
              leaving ? "delay-0" : "delay-75"
            }`}
          >
            {text?.caption}
          </p>
          <p
            className={`mt-2 text-lg font-bold leading-snug transition-all duration-500 ease-out sm:text-xl ${textState} ${
              leaving ? "delay-0" : "delay-200"
            }`}
          >
            “{text?.quote}”
          </p>
        </div>
        <div className="mt-4 flex gap-1.5">
          {slides.map((slide, i) => (
            <button
              key={slide.src}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`${i + 1} / ${slides.length}`}
              aria-current={i === index}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                i === index ? "w-8 bg-gold" : "w-4 bg-white/50 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
