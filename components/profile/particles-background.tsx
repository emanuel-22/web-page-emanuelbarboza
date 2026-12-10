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

// Light theme needs darker, more opaque marks to read on the off-white page;
// the dark theme keeps its subtle grays.
const palette = {
  dark: { dot: "#9a9a9a", dotOpacity: 0.5, link: "#8a8a8a", linkOpacity: 0.25, grab: 0.5 },
  light: { dot: "#374151", dotOpacity: 0.75, link: "#4b5563", linkOpacity: 0.45, grab: 0.8 },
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
          value: 70,
          density: {
            enable: true,
            width: 1440,
            height: 900,
          },
        },

        color: {
          value: colors.dot,
        },

        opacity: {
          value: colors.dotOpacity,
        },

        size: {
          value: {
            min: 1,
            max: 2.5,
          },
        },

        links: {
          enable: true,
          distance: 140,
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
