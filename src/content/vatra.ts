export type VatraImageAsset = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

type VatraRevealConfig = {
  sourceLabel: string;
  assets: {
    tree: VatraImageAsset;
    navigationReference: VatraImageAsset;
    redVelvet: VatraImageAsset;
    midnightDetail: VatraImageAsset;
    classic: VatraImageAsset;
    midnight: VatraImageAsset;
    openingVideo: string | null;
  };
  stages: ReadonlyArray<{
    number: string;
    id: string;
    label: string;
    availability: "casls" | "source";
  }>;
  page: {
    brand: string;
    navigation: ReadonlyArray<string>;
    heroTitle: string;
    heroText: string;
    modelTitle: string;
    models: ReadonlyArray<string>;
    processEyebrow: string;
    processTitle: string;
    processSteps: ReadonlyArray<string>;
    ctaEyebrow: string;
    ctaTitle: string;
    sourceNote: string;
  };
};

export const vatraReveal: VatraRevealConfig = {
  sourceLabel: "Vorhandenes Material aus dem Vatra-Snapshot",
  assets: {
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
    redVelvet: {
      src: "/vatra/vatra-red-velvet.jpg",
      width: 1067,
      height: 1600,
      alt: "",
    },
    midnightDetail: {
      src: "/vatra/vatra-midnight-detail.jpg",
      width: 1067,
      height: 1600,
      alt: "",
    },
    classic: {
      src: "/vatra/vatra-classic.jpg",
      width: 1600,
      height: 1067,
      alt: "",
    },
    midnight: {
      src: "/vatra/vatra-midnight.jpg",
      width: 1600,
      height: 1067,
      alt: "",
    },
    openingVideo: null,
  },
  stages: [
    { number: "01", id: "casls", label: "Casls-Form", availability: "casls" },
    { number: "02", id: "atmosphere", label: "Vatra-Material", availability: "source" },
    { number: "03", id: "navigation", label: "Vatra-Oberfläche", availability: "source" },
    { number: "04", id: "homepage", label: "Vatra-Startseite", availability: "source" },
    { number: "05", id: "case", label: "Case-Ansicht", availability: "source" },
  ],
  page: {
    brand: "Vatra Studio",
    navigation: ["Start", "Modelle", "Verfügbare Unikate", "Über uns", "FAQ"],
    heroTitle: "Der Tisch als Mittelpunkt.",
    heroText: "Ihr individuell gefertigter Massivholztisch aus ausgewähltem und zertifiziertem Holz.",
    modelTitle: "Unsere Tische",
    models: ["Klassiker Classic", "Midnight Current", "Red Velvet"],
    processEyebrow: "Entstehung",
    processTitle: "So entsteht Ihr Tisch",
    processSteps: ["Auswahl im Wald", "Sägeprozess", "Abstimmung", "Trocknung", "Endfertigung", "Lieferung"],
    ctaEyebrow: "Individuelle Fertigung",
    ctaTitle: "Haben Sie schon eine Vorstellung?",
    sourceNote: "Vorschau aus vorhandenen Vatra-Startseiteninhalten und Originalmedien.",
  },
};
