import type { Metadata } from "next";
import type { ReactNode } from "react";
import Script from "next/script";

import "./globals.css";

import { site } from "@/content/site";

export const metadata: Metadata = {
  title: {
    default: site.metaTitle,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="de">
      <body>
        <Script id="casls-desktop-intro-gate" strategy="beforeInteractive">
          {`if (location.pathname === "/" && matchMedia("(min-width: 861px)").matches && matchMedia("(prefers-reduced-motion: no-preference)").matches) { document.documentElement.dataset.brandIntro = "pending"; }`}
        </Script>
        {children}
      </body>
    </html>
  );
}
