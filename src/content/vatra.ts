export type VatraImageAsset = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

type VatraRevealConfig = {
  sourceLabel: string;
  assets: {
    palette: VatraImageAsset;
    tree: VatraImageAsset;
    navigationReference: VatraImageAsset;
    homepageScreenshot: VatraImageAsset | null;
    openingVideo: string | null;
  };
  stages: ReadonlyArray<{
    number: string;
    id: string;
    label: string;
    availability: "source" | "placeholder";
  }>;
  homepageSlot: {
    label: string;
    note: string;
    preferredFormat: string;
    recommendedWidth: number;
    recommendedMinHeight: number;
  };
};

export const vatraReveal: VatraRevealConfig = {
  sourceLabel: "Vorhandenes Material aus dem Vatra-Snapshot",
  assets: {
    palette: {
      src: "/vatra/vatra-palette.jpeg",
      width: 444,
      height: 444,
      alt: "",
    },
    tree: {
      src: "/vatra/vatra-tree.jpg",
      width: 1672,
      height: 941,
      alt: "",
    },
    navigationReference: {
      src: "/vatra/vatra-navigation-reference.jpeg",
      width: 1600,
      height: 1121,
      alt: "",
    },
    homepageScreenshot: null,
    openingVideo: null,
  },
  stages: [
    { number: "01", id: "palette", label: "Farbwelt", availability: "source" },
    { number: "02", id: "tree", label: "Baum-Motiv", availability: "source" },
    { number: "03", id: "navigation", label: "Navigation", availability: "source" },
    { number: "04", id: "interaction", label: "Interaktion", availability: "placeholder" },
    { number: "05", id: "homepage", label: "Startansicht", availability: "placeholder" },
  ],
  homepageSlot: {
    label: "Vertikale Vatra-Startansicht",
    note: "Austauschbarer Screenshot-Slot — finale Aufnahme steht noch aus.",
    preferredFormat: "AVIF, WebP oder hochauflösendes JPEG",
    recommendedWidth: 1600,
    recommendedMinHeight: 3200,
  },
};
