export const storeColorMix = [60, 30, 10] as const;

export const storePalettes = [
  {
    id: "garden-party",
    name: "Garden party",
    descriptor: "Chalk · fern · citron",
    mix: storeColorMix,
  },
] as const;

export type StorePaletteId = (typeof storePalettes)[number]["id"];