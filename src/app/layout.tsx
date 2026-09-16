import type { Metadata } from "next";
import type { ReactNode } from "react";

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
      <body>{children}</body>
    </html>
  );
}
