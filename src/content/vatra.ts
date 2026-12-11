export type VatraCaptureAsset = {
  src: string;
  width: number;
  height: number;
};

export const vatraReveal = {
  source: {
    url: "https://vatrastudio.de/de",
    label: "Aktueller öffentlicher Vatra-Auftritt",
    capturedAt: "2026-09-16",
    method: "Kanonische Browser-Captures aus echten Viewports",
  },
  captures: {
    desktop: {
      src: "/vatra/vatra-current-desktop.webp",
      width: 1440,
      height: 6209,
    },
    mobile: {
      src: "/vatra/vatra-current-mobile.webp",
      width: 390,
      height: 11312,
    },
  } satisfies Record<"desktop" | "mobile", VatraCaptureAsset>,
  preview: {
    src: "/vatra/vatra-sale-concept-poster.webp",
    width: 1863,
    height: 910,
  } satisfies VatraCaptureAsset,
  scrollVideo: {
    src: "/vatra/vatra-scroll-adventure-2026-12-10-20-27-18.mp4",
    type: "video/mp4",
  },
  storyPositions: {
    2: { desktop: 0, mobile: 0 },
    3: { desktop: 0.216, mobile: 0.197 },
    4: { desktop: 0.402, mobile: 0.383 },
    5: { desktop: 0, mobile: 0 },
  },
  stages: [
    { number: "00", id: "listening", label: "Zuhören", availability: "casls" },
    { number: "01", id: "perspectives", label: "Perspektiven", availability: "casls" },
    { number: "02", id: "entry", label: "Vatra-Einstieg", availability: "source" },
    { number: "03", id: "content", label: "Vatra-Inhalt", availability: "source" },
    { number: "04", id: "process", label: "Vatra-Prozess", availability: "source" },
    { number: "05", id: "site", label: "Vatra-Startansicht", availability: "source" },
  ],
} as const;
