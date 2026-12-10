"use client";

import { useMemo } from "react";
import Particles, { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

import type { Engine, ISourceOptions } from "@tsparticles/engine";
import { useTheme } from "@/lib/theme";

// Must be a stable reference — ParticlesProvider throws if the init callback
// identity changes while the engine is still loading.
const initEngine = async (engine: Engine) => {
  await loadSlim(engine);
};

// On the light page long gray links read as cobwebs, so the light theme uses
// fewer particles and shorter links, with dark, well-marked dots. The dark
// theme keeps its original look (white dots, faint gray links).
const palette = {
  dark: { count: 70, distance: 140, dot: "#ffffff", dotOpacity: 0.5, dotSize: { min: 1, max: 2.5 }, link: "#8a8a8a", linkOpacity: 0.25, grab: 0.5 },
  // Dots stay well marked (dark, a bit larger) like in the dark theme.
  light: { count: 50, distance: 120, dot: "#1f2937", dotOpacity: 0.8, dotSize: { min: 1.5, max: 3 }, link: "#64748b", linkOpacity: 0.5, grab: 0.8 },
} as const;

/** Ambient network-of-nodes background, evoking a graph / neural net. */
export function ParticlesBackground() {
  const { theme } = useTheme();
  const colors = palette[theme];
  const options: ISourceOptions = useMemo(
    () => ({
      fullScreen: { enable: false },

      background: {
        color: {
          value: "transparent",
        },
      },

      fpsLimit: 60,

      particles: {
        number: {
          value: colors.count,
          density: {
            enable: true,
            width: 1440,
            height: 900,
          },
        },

        // tsParticles v4 reads the dot color from `paint.fill`; the old
        // `particles.color` key is silently ignored (dots render white).
        paint: {
          fill: {
            enable: true,
            color: { value: colors.dot },
          },
        },

        opacity: {
          value: colors.dotOpacity,
        },

        size: {
          value: colors.dotSize,
        },

        links: {
          enable: true,
          distance: colors.distance,
          color: colors.link,
          opacity: colors.linkOpacity,
          width: 1,
        },

        move: {
          enable: true,
          speed: 0.4,
          direction: "none",
          random: true,
          outModes: {
            default: "out",
          },
        },
      },

      interactivity: {
        events: {
          onHover: {
            enable: true,
            mode: "grab",
          },
        },

        modes: {
          grab: {
            distance: 160,
            links: {
              opacity: colors.grab,
            },
          },
        },
      },

      detectRetina: true,
    }),
    [colors]
  );

  return (
    <ParticlesProvider init={initEngine}>
      <Particles
        // Remount on theme change so the new colors apply right away.
        key={theme}
        id="hero-particles"
        options={options}
        className="absolute inset-0 h-full w-full"
      />
    </ParticlesProvider>
  );
}
