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
- `src/components/case-study.tsx`: austauschbare Vorschau und native Detailansicht.
- `src/content/vatra.ts`: zentrale Vatra-Reveal- und Asset-Konfiguration.
- `public/vatra/`: geprüfte, lokale Kopien freigegebener Vatra-Referenzmedien.
- `src/app/style-tile/page.tsx`: Design-Ansicht mit echten Website-Komponenten
  (nicht zur Indexierung bestimmt).

Die Seite verwendet Systemschriften, CSS-Materialien und drei lokal abgelegte,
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

Bis 900 px Breite entfallen Pinning und JavaScript-Choreografie.
`prefers-reduced-motion: reduce` deaktiviert Transformationen durch Scrollen,
Transitions und Sticky-Phasen. Mobile und Reduced Motion zeigen stattdessen
fünf ruhige, statische Zustandsbilder. Text wird niemals für Animationen
ausgeblendet. Auch ohne JavaScript bleiben alle Kapitel, Ankerlinks und das
native `details` der Projektvorschau bedienbar.

## Bewusste Platzhalter

Vatra Studio ist ausschließlich als **geplanter Showcase** gekennzeichnet.
Die fünfstufige Reveal-Struktur verwendet vorhandene Referenzen für Farbwelt,
Waldmotiv und Navigation. Der Interaktionszustand und die vollständige,
vertikale Startansicht bleiben ausdrücklich markierte Medien-Slots. Sie werden
in `src/content/vatra.ts` zentral ersetzt, sobald geprüftes Material vorliegt;
für die Langansicht ist ein optimiertes, hochauflösendes Bild vorgesehen.
Es gibt keine erfundenen Screens, Funktionen, Resultate oder Kundenstimmen.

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
