import type { Metadata } from "next";

import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Datenschutz",
  description: "Informationen zur Verarbeitung personenbezogener Daten bei Casls Online.",
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Datenschutz">
      <section aria-labelledby="controller-heading">
        <h2 id="controller-heading">1. Verantwortlicher</h2>
        <p>Verantwortlich für die Verarbeitung personenbezogener Daten auf dieser Website ist:</p>
        <address>
          <strong>Casl’s</strong><br />
          Christopher A. Schön-Leitao<br />
          Anni-von-Gottberg Straße 8<br />
          14480 Potsdam<br />
          Deutschland
        </address>
        <p>E-Mail: <a href="mailto:the@casls.de">the@casls.de</a></p>
      </section>

      <section aria-labelledby="hosting-heading">
        <h2 id="hosting-heading">2. Hosting und Auslieferung über Vercel</h2>
        <p>
          Casls Online wird über Vercel bereitgestellt. Beim Aufruf der Website werden technisch
          notwendige Verbindungsdaten verarbeitet. Dazu können insbesondere IP-Adresse, Zeitpunkt
          des Abrufs, angeforderte URL, Referrer, Browser- und Geräteinformationen sowie der
          HTTP-Status gehören. Die Verarbeitung dient der sicheren und zuverlässigen Auslieferung,
          der Fehleranalyse und dem Schutz vor Missbrauch.
        </p>
        <p>
          Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Das berechtigte Interesse liegt im sicheren,
          stabilen und effizienten Betrieb der Website. Eingesetzter Anbieter ist Vercel Inc.,
          440 N Barranca Avenue #4133, Covina, CA 91723, USA. Eine Verarbeitung in den USA oder
          durch Unterauftragnehmer kann nicht ausgeschlossen werden.
        </p>
        <p>
          Weitere Informationen: <a href="https://vercel.com/legal/privacy-notice" target="_blank" rel="noreferrer noopener">Datenschutzhinweise von Vercel ↗</a>
        </p>
      </section>

      <section aria-labelledby="dns-heading">
        <h2 id="dns-heading">3. DNS über Cloudflare</h2>
        <p>
          Für die autoritative Namensauflösung der Domain casls.online wird Cloudflare eingesetzt.
          Dabei können für die Bearbeitung von DNS-Anfragen technische Netzwerkdaten verarbeitet
          werden. Die Website-Inhalte werden im aktuell geprüften Stand direkt durch Vercel
          ausgeliefert; Cloudflare ist dabei nicht als HTTP-Proxy oder CDN vorgeschaltet.
        </p>
        <p>
          Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Das berechtigte Interesse liegt in einer
          stabilen, sicheren und schnellen Erreichbarkeit der Domain. Anbieter ist Cloudflare, Inc.,
          101 Townsend St, San Francisco, CA 94107, USA. Eine Verarbeitung in den USA kann nicht
          ausgeschlossen werden.
        </p>
        <p>
          Weitere Informationen: <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noreferrer noopener">Datenschutzhinweise von Cloudflare ↗</a>
        </p>
      </section>

      <section aria-labelledby="contact-heading">
        <h2 id="contact-heading">4. Kontaktaufnahme per E-Mail</h2>
        <p>
          Die Kontaktlinks auf Casls Online öffnen das E-Mail-Programm des Besuchers. Es gibt kein
          Kontaktformular; vor dem Versand werden dadurch keine eingegebenen Nachrichtendaten an
          Casls Online übertragen. Wird eine E-Mail an the@casls.de gesendet, werden die mitgeteilten
          Kontaktdaten und Inhalte zur Bearbeitung der Anfrage verarbeitet.
        </p>
        <p>
          Bezieht sich die Anfrage auf einen möglichen oder bestehenden Vertrag, ist Art. 6 Abs. 1
          lit. b DSGVO die Rechtsgrundlage. Für sonstige Anfragen ist die Rechtsgrundlage Art. 6
          Abs. 1 lit. f DSGVO; das berechtigte Interesse liegt in der Beantwortung der Nachricht.
          Die Daten werden gelöscht, wenn die Anfrage abschließend bearbeitet ist und keine
          gesetzlichen Aufbewahrungspflichten entgegenstehen.
        </p>
        <p>
          Der Empfang von E-Mails an die Domain casls.de erfolgt über IONOS SE, Elgendorfer Str. 57,
          56410 Montabaur. Beim Versand einer E-Mail werden die für die Übermittlung erforderlichen
          technischen Daten sowie die Nachricht und mögliche Anhänge durch die beteiligten
          Mailserver verarbeitet.
        </p>
        <p>
          Weitere Informationen: <a href="https://www.ionos.de/terms-gtc/datenschutzerklaerung/" target="_blank" rel="noreferrer noopener">Datenschutzhinweise von IONOS ↗</a>
        </p>
      </section>

      <section aria-labelledby="external-heading">
        <h2 id="external-heading">5. Vatra-Vorschau und externe Links</h2>
        <p>
          Die Vatra-Vorschau wird aus lokalen Bilddateien von Casls Online geladen. Beim bloßen
          Betrachten der Vorschau wird keine Verbindung zu vatrastudio.de hergestellt. Erst beim
          Anklicken des sichtbaren Vatra-Links wird die externe Website geöffnet; dort gilt die
          Datenschutzerklärung des jeweiligen Betreibers. Entsprechendes gilt für den Link zu
          casls.de.
        </p>
      </section>

      <section aria-labelledby="tracking-heading">
        <h2 id="tracking-heading">6. Cookies, Analyse und weitere Drittinhalte</h2>
        <p>
          Im aktuell geprüften Stand setzt Casls Online selbst keine Cookies und verwendet keine
          Analyse-, Tracking- oder Marketingdienste. Es gibt keine externen Video-Einbettungen,
          extern geladenen Schriftarten, Live-iFrames oder Social-Media-Plugins. Die Showcase-
          Videoaufzeichnung liegt als lokale MP4-Datei auf derselben Website; Bilder und Schriften
          werden ebenfalls lokal beziehungsweise als Systemschriften bereitgestellt.
        </p>
      </section>

      <section aria-labelledby="rights-heading">
        <h2 id="rights-heading">7. Rechte betroffener Personen</h2>
        <p>
          Betroffene Personen haben im Rahmen der gesetzlichen Voraussetzungen das Recht auf
          Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit
          und Widerspruch. Außerdem besteht das Recht, sich bei einer zuständigen
          Datenschutz-Aufsichtsbehörde zu beschweren.
        </p>
      </section>

      <section aria-labelledby="version-heading">
        <h2 id="version-heading">8. Stand</h2>
        <p>Stand: September 2026</p>
      </section>
    </LegalPage>
  );
}
