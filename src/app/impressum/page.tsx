import type { Metadata } from "next";

import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Impressum",
  description: "Anbieterkennzeichnung und Kontakt für Casls Online.",
};

export default function ImprintPage() {
  return (
    <LegalPage title="Impressum">
      <section aria-labelledby="provider-heading">
        <h2 id="provider-heading">Angaben gemäß § 5 DDG</h2>
        <p>Casls Online ist ein Angebot von Casl’s und wird von folgendem Anbieter betrieben:</p>
        <address>
          <strong>Casl’s</strong><br />
          Christopher A. Schön-Leitao<br />
          Anni-von-Gottberg Straße 8<br />
          14480 Potsdam<br />
          Deutschland
        </address>
        <p>E-Mail: <a href="mailto:the@casls.de">the@casls.de</a></p>
      </section>

      <section aria-labelledby="editorial-heading">
        <h2 id="editorial-heading">Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
        <address>
          Christopher A. Schön-Leitao<br />
          Anni-von-Gottberg Straße 8<br />
          14480 Potsdam
        </address>
      </section>
    </LegalPage>
  );
}
