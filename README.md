# casls.online

Erster Landingpage-Prototyp für das eigenständige Webdesign-Angebot von Casls.
Casls.de bleibt die Marke für Data Analytics & Data Science.

## Lokal starten

Node.js ab 20.9, npm und die eingecheckte Lockdatei:

```bash
npm ci
npm run dev
```

Die Landingpage liegt unter `http://localhost:3000`, die editierbare
Design-Ansicht unter `http://localhost:3000/style-tile`.

## Gestalterische Grundlage

[Style Tile und Visual Story](design/STYLE-TILE.md) dokumentieren Farb-Tokens,
Typografie, Komponenten, Materialien und Scroll-Pacing. Die fünf Zustände der
zentralen Form sind Verstehen, Strukturieren, Gestalten, Schärfen und der
fertige Auftritt.

- `src/content/site.ts`: zentrale deutschsprachige Website-Texte und Linkziele.
- `src/app/tokens.css`: Farben, Materialfarben, Schriftfamilien und Seitenränder.
- `src/app/globals.css`: Layout, Komponenten, responsive und reduzierte Bewegung.
- `src/components/product-object.tsx`: Ebenenobjekt und statische Zustandsbilder.
- `src/components/product-story.tsx`: fünf Kapitel mit einem gemeinsamen Objekt.
- `src/components/scroll-motion.tsx`: einzige eigene Client-Komponente.
- `src/components/case-study.tsx`: maskierter, mit dem Seitenscroll bewegter Vatra-Preview.
- `src/components/collaboration-object.tsx`: eigenständige visuelle Zusammenarbeitsszene.
- `src/content/vatra.ts`: zentrale Vatra-Reveal- und Asset-Konfiguration.
- `public/vatra/`: geprüfte, lokale Kopien freigegebener Vatra-Referenzmedien.
- `src/app/style-tile/page.tsx`: Design-Ansicht mit echten Website-Komponenten
  (nicht zur Indexierung bestimmt).

Die Seite verwendet Systemschriften, CSS-Materialien und sechs lokal abgelegte,
unveränderte Referenzmedien aus dem vorhandenen Vatra-Projektbestand. Es gibt
keine entfernten Fonts, Stockbilder, Videos, generierten Assets oder neue
Laufzeitabhängigkeiten. Next.js rendert Seiten und Inhalte statisch vor. Es
gibt kein Backend, CMS, Formular-Backend oder Tracking.

## Scroll-Verhalten

Der Browser behält die native Scrollrichtung und die Anker-Navigation. Ab
901 px Breite bleibt dasselbe Ebenenobjekt über fünf großzügige Kapitel
gepinnt. Ein IntersectionObserver begrenzt die Scroll-Berechnungen auf die
sichtbare Story; requestAnimationFrame aktualisiert ausschließlich
CSS-Variablen für Ordnung, Oberfläche, Reduktion und finalen Frame.
Das sichtbare Kapitel bestimmt dabei diskret beide Statusanzeigen; nur die
Linie innerhalb des aktiven Fünftels folgt dem lokalen Kapitelfortschritt.
Direkte Sprünge zu den Kapitel-IDs werden aus der realen Elementposition
ermittelt und zeigen sofort den passenden Status.

Vatra tritt ab Zustand 02 innerhalb derselben Form auf: zuerst als Waldmotiv,
dann als vorhandene Navigationsreferenz und schließlich als aus echten
Startseiteninhalten und Originalbildern zusammengesetzte Seitenansicht. Im
Showcase bewegt der native Seitenscroll diese vertikale Ansicht durch einen
maskierten Browserframe; es gibt keinen inneren Scrollbereich. Die Szene zur
Zusammenarbeit richtet zwei eigenständige Perspektiven entlang der vier
Prozessschritte zu einer gemeinsamen digitalen Fläche aus.

Bis 900 px Breite entfallen Pinning und JavaScript-Choreografie.
`prefers-reduced-motion: reduce` deaktiviert Transformationen durch Scrollen,
Transitions und Sticky-Phasen. Mobile und Reduced Motion zeigen stattdessen
fünf ruhige, statische Zustandsbilder. Text wird niemals für Animationen
ausgeblendet. Auch ohne JavaScript bleiben alle Kapitel, Ankerlinks und das
native `details` der Projektvorschau bedienbar.

## Bewusste Platzhalter

Vatra Studio ist ausschließlich als **geplanter Showcase** gekennzeichnet.
Die Reveal-Struktur verwendet ausschließlich vorhandene Vatra-Referenzen:
Waldmotiv, Navigationsaufnahme und Originalbilder. Die vertikale Vorschau ist
eine im Casls-Projekt aufgebaute Komposition der tatsächlich vorhandenen
Startseiteninhalte; sie ist keine veröffentlichte Case Study und behauptet
keine Projektergebnisse. Assets und Texte bleiben über `src/content/vatra.ts`
zentral austauschbar. Es gibt keine generierten Ersatz-Screens, erfundenen
Funktionen, Resultate oder Kundenstimmen.

Der Kontakt-Button öffnet direkt `mailto:the@casls.de`; es gibt kein Formular
und keine Erfolgsmeldungs-Attrappe. Der Header verlinkt für Daten & Strategie
auf `https://casls.de` und verwendet das vorhandene offizielle Casls-Logo.
Die Seite ist aktuell deutsch; bei einer EN-Version gilt die Parität aus
`AGENTS.md`.

## Qualität prüfen

```bash
npm run lint
npm run typecheck
npm run build
git diff --check
```

`npm run check` kombiniert Linting, Typprüfung und Production-Build.
Den gebauten Stand lokal prüfen:

```bash
npm run start -- --hostname 127.0.0.1 --port 3107
```

Visuelle Prüfgrößen: 375, 768, 1024 und 1440 px. Zusätzlich Tastatur-Navigation,
alle Kapitelanker, das aufklappbare Case-Study-Gerüst, Reduced Motion und
Lesbarkeit ohne JavaScript prüfen. Ein erfolgreicher lokaler Smoke-Test
ersetzt noch keinen vollständigen Accessibility- oder Browser-Audit.

## GitHub und späteres Hosting

Das private Repository ist `ItsCasl/casls.online`; `main` verfolgt
`origin/main`. Nur einzeln geprüfte Dateien committen, keine Nutzeränderungen
einschließen. Neue Pushes benötigen eine ausdrückliche Freigabe.

Die vorhandenen Next.js-Skripte sind mit dem üblichen Vercel-Import kompatibel.
Vor einer Veröffentlichung müssen reale Showcase-Inhalte, Kontaktablauf,
rechtliche Pflichtangaben und Metadaten für den finalen Stand geprüft werden.
Deployment, Domain und DNS sind separate Schritte und wurden hier nicht
eingerichtet. Es gibt keine CI/CD-Automation in diesem Repository.

Arbeits- und Sicherheitsregeln stehen in [AGENTS.md](AGENTS.md).
