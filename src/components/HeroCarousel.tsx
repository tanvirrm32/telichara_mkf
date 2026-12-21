"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export default function HeroCarousel({
  images,
  alt,
  badge1,
  badge2,
  caption,
  quote,
}: {
  images: string[];
  alt: string;
  badge1: string;
  badge2: string;
  caption: string;
  quote: string;
}) {
  const slides = images.filter((src, i) => src && images.indexOf(src) === i);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reducedMotion = useRef(false);

  useEffect(() => {
    reducedMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  useEffect(() => {
    if (paused || slides.length < 2) return;
    const id = setInterval(() => {
      if (reducedMotion.current || document.hidden) return;
      setIndex((i) => (i + 1) % slides.length);
    }, 4000);
    return () => clearInterval(id);
  }, [paused, slides.length]);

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
      {slides.map((src, i) => (
        <Image
          key={src}
          src={src}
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
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/25" />
      <div className="absolute inset-x-0 top-0 flex flex-wrap items-start justify-between gap-2 p-4 sm:p-5">
        <span className="rounded-full bg-black/55 px-3.5 py-1.5 text-sm font-bold text-white backdrop-blur">
          {badge1}
        </span>
        <span className="rounded-full bg-black/55 px-3.5 py-1.5 text-sm font-bold text-white backdrop-blur">
          {badge2}
        </span>
      </div>
      <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-7">
        <p className="text-sm font-extrabold text-gold-2">{caption}</p>
        <p className="mt-2 text-lg font-bold leading-snug sm:text-xl">“{quote}”</p>
        <div className="mt-4 flex gap-1.5">
          {slides.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setIndex(i)}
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
