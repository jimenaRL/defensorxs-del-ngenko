"use client";

import { useEffect, useRef } from "react";

type Props = {
  label: string;
  src: string;
  poster?: string | null;
  captions?: string | null;
  locale: string;
  fallbackText: string;
};

export default function CloudinaryVideo({
  label,
  src,
  poster,
  captions,
  locale,
  fallbackText,
}: Props) {
  const figure = useRef<HTMLElement>(null);

  useEffect(() => {
    const header = document.querySelector("body > header");
    const hero = figure.current;
    if (!header || !hero) throw new Error("The hero video requires the shared site header");

    const updateHeaderBackground = () => {
      const headerBounds = header.getBoundingClientRect();
      const heroBounds = hero.getBoundingClientRect();
      header.toggleAttribute(
        "data-over-video",
        heroBounds.top <= headerBounds.top && heroBounds.bottom >= headerBounds.bottom,
      );
    };

    const resizeObserver = new ResizeObserver(updateHeaderBackground);
    resizeObserver.observe(header);
    resizeObserver.observe(hero);
    window.addEventListener("scroll", updateHeaderBackground, { passive: true });
    updateHeaderBackground();

    return () => {
      window.removeEventListener("scroll", updateHeaderBackground);
      resizeObserver.disconnect();
      header.removeAttribute("data-over-video");
    };
  }, []);

  return (
    <figure ref={figure} className="w-full">
      <video
        aria-label={label}
        className="aspect-video w-full bg-black object-contain"
        autoPlay
        crossOrigin={captions ? "anonymous" : undefined}
        loop
        muted
        playsInline
        preload="metadata"
        poster={poster ?? undefined}
      >
        <source src={src} type="video/mp4" />
        {captions && (
          <track
            default
            kind="captions"
            src={captions}
            srcLang={locale}
            label={locale}
          />
        )}
        {fallbackText}
      </video>
      <figcaption className="sr-only">{label}</figcaption>
    </figure>
  );
}
