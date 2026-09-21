import type { ReactNode } from "react";
import Link from "next/link";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export function LegalPage({ children, title }: { children: ReactNode; title: string }) {
  return (
    <div id="anfang" className="legal-page">
      <a className="skip-link" href="#inhalt">Zum Inhalt</a>
      <SiteHeader />
      <main id="inhalt" className="legal-main section-pad">
        <Link className="legal-back" href="/">← Zurück zur Startseite</Link>
        <header className="legal-heading">
          <p className="eyebrow">Rechtliches</p>
          <h1>{title}</h1>
        </header>
        <div className="legal-copy">{children}</div>
      </main>
      <SiteFooter />
    </div>
  );
}
