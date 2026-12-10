"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";

const ParticlesBackground = dynamic(
  () =>
    import("@/components/profile/particles-background").then(
      (m) => m.ParticlesBackground
    ),
  { ssr: false }
);

interface HeroProps {
  name: string;
  headline?: string;
}

/**
 * A short, muted, looping clip of Emanuel: a "living portrait". It only
 * starts playing on the client and never for visitors who ask for reduced
 * motion — they (and anyone before hydration) see the poster frame.
 */
function HeroPortrait() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (reduce.matches) video.pause();
      else video.play().catch(() => {
        // Autoplay can be blocked (e.g. data saver): the poster stays.
      });
    };
    sync();
    reduce.addEventListener("change", sync);
    return () => reduce.removeEventListener("change", sync);
  }, []);

  return (
    <div
      className="animate-fade-in-up relative mx-auto w-40 shrink-0 sm:w-48 lg:mx-0 lg:w-72 xl:w-80"
      style={{ animationDelay: "200ms" }}
    >
      <div className="overflow-hidden rounded-3xl border border-border bg-muted shadow-2xl shadow-black/20">
        <video
          ref={ref}
          muted
          loop
          playsInline
          preload="metadata"
          poster="/hero/hero-poster.webp"
          // Decorative: the name is already in the <h1> next to it.
          aria-hidden
          className="aspect-4/5 w-full object-cover"
        >
          <source src="/hero/hero.webm" type="video/webm" />
          <source src="/hero/hero.mp4" type="video/mp4" />
        </video>
      </div>
    </div>
  );
}

export function Hero({ name, headline }: HeroProps) {
  return (
    <section
      id="inicio"
      className="relative flex min-h-screen items-center overflow-hidden bg-background"
    >
      <div className="absolute inset-0 z-0">
        <ParticlesBackground />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center gap-8 px-4 py-24 sm:px-6 lg:flex-row-reverse lg:justify-between lg:gap-12 lg:py-0">
        <HeroPortrait />

        <div className="mx-auto max-w-3xl space-y-6 text-center lg:mx-0 lg:text-left">
          <h1
            className="animate-fade-in-up relative text-5xl font-bold tracking-tight sm:text-6xl lg:text-6xl xl:text-7xl"
            style={{ animationDelay: "0ms" }}
          >
            <span className="relative inline-block">
              <span aria-hidden="true">{name}</span>
              <span className="sr-only">{name}</span>
              <span
                aria-hidden="true"
                className="absolute inset-y-0 right-0 bg-background"
                style={{
                  animationName: "typewriter-loop-width",
                  animationDuration: "5s",
                  animationDelay: "400ms",
                  animationTimingFunction: `steps(${Math.max(name.length, 1)}, end)`,
                  animationIterationCount: "infinite",
                }}
              >
                <span
                  aria-hidden="true"
                  className="animate-blink-caret absolute top-1/2 left-0 h-[0.8em] w-0.75 -translate-y-1/2 bg-foreground"
                />
              </span>
            </span>

            <span
              aria-hidden="true"
              className="absolute -right-3 -top-5 hidden -rotate-12 rounded-2xl border border-border bg-card px-2.5 py-1.5 text-2xl shadow-lg sm:flex sm:items-center sm:justify-center"
            >
              💻
            </span>
          </h1>

          {headline && (
            <p
              className="animate-fade-in-up text-lg text-muted-foreground sm:text-xl md:text-2xl"
              style={{ animationDelay: "120ms" }}
            >
              {headline}
            </p>
          )}
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-8 z-10 flex justify-center">
        <div className="flex h-9 w-5 items-start justify-center rounded-full border border-border/70 p-1.5">
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground" />
        </div>
      </div>
    </section>
  );
}
