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
Typografie, Komponenten, Materialien und Scroll-Pacing. Die sechs Zustände der
zentralen Form beginnen mit Zuhören und führen über Perspektiven sammeln,
Verdichten, Gestalten und Schärfen zum fertigen Auftritt.

- `src/content/site.ts`: zentrale deutschsprachige Website-Texte und Linkziele.
- `src/app/tokens.css`: Farben, Materialfarben, Schriftfamilien und Seitenränder.
- `src/app/globals.css`: Layout, Komponenten, responsive und reduzierte Bewegung.
- `src/components/product-object.tsx`: Ebenenobjekt und statische Zustandsbilder.
- `src/components/product-story.tsx`: sechs Kapitel mit einem gemeinsamen Objekt.
- `src/components/scroll-motion.tsx`: einzige eigene Client-Komponente.
- `src/components/case-study.tsx`: maskierter, mit dem Seitenscroll bewegter Vatra-Preview.
- `src/content/vatra.ts`: kanonische Vatra-Quelle, Capture-Metadaten und reale Seitenpositionen.
- `public/vatra/`: unveränderte Desktop- und Mobile-Captures des aktuellen öffentlichen Vatra-Auftritts.
- `src/app/style-tile/page.tsx`: Design-Ansicht mit echten Website-Komponenten
  (nicht zur Indexierung bestimmt).

Die Seite verwendet Systemschriften, CSS-Materialien, lokal abgelegte,
kanonische Browser-Captures und eine lokale Vatra-Videoaufzeichnung. Es gibt
keine entfernten Fonts, Stockbilder, nachgebauten Vatra-Komponenten oder neue
Laufzeitabhängigkeiten.
Next.js rendert Seiten und Inhalte statisch vor. Es gibt kein Backend, CMS,
Formular-Backend oder Tracking.

## Scroll-Verhalten

Der Browser behält die native Scrollrichtung und die Anker-Navigation. Ab
901 px Breite bleibt dasselbe Ebenenobjekt über sechs großzügige Kapitel
gepinnt. `requestAnimationFrame` aktualisiert ausschließlich CSS-Variablen für
Ordnung, Oberfläche, Reduktion und finalen Frame.
Das sichtbare Kapitel bestimmt dabei diskret beide Statusanzeigen; nur die
Linie innerhalb des aktiven Sechstels folgt dem lokalen Kapitelfortschritt.
Direkte Sprünge zu den Kapitel-IDs werden aus der realen Elementposition
ermittelt und zeigen sofort den passenden Status.

Vatra tritt ab Zustand 02 innerhalb derselben Form auf. Alle Zustände sind
Ausschnitte derselben aktuellen, pixelgetreuen Browser-Captures; es werden
keine Vatra-UI, Karten oder Inhalte in Casls Online nachgebaut. Unmittelbar vor
Kapitel 05 richtet sich das Ebenenobjekt aus, schließt zum finalen Frame und
bleibt in einem ruhigen Hold. Rückwärts löst es sich erst nach dem klaren
Verlassen dieser Docking-Zone wieder auf.

Im Showcase bleibt der Browserframe über einen großzügigen Bereich von
`520svh` gepinnt. Der native Seitenscroll scrubbelt dieselbe vertikale Quelle
zweimal durch den maskierten Frame; am internen Zykluswechsel liegt ein kurzer
weicher Fade statt eines sichtbaren Sprungs. Danach endet die Sequenz sauber
und Abschnitt 07 folgt im normalen Lesefluss. Es gibt keinen inneren
Scrollbereich. Die Navigation springt zu gemessenen Positionen des realen
Seitenablaufs und folgt dem aktiven Zustand vorwärts wie rückwärts.

Bis 900 px Breite entfällt die äußere Frame-Parallax; der Showcase bleibt
vereinfachter gepinnt und verwendet nur einen ruhigen Capture-Durchlauf.
`prefers-reduced-motion: reduce` deaktiviert Transformationen durch Scrollen,
Transitions und Sticky-Phasen. Reduced Motion zeigt stattdessen einen
stabilen Frame. Text wird niemals für Animationen ausgeblendet. Auch ohne
JavaScript bleiben alle Kapitel, Ankerlinks und das vollständige Projektpreview
lesbar.

## Bewusste Platzhalter

Vatra Studio ist ausschließlich als **geplanter Showcase** gekennzeichnet.
Visuelle Source of Truth ist der am 16.09.2026 kontrolliert erfasste öffentliche
Stand von `https://vatrastudio.de/de`. Ein Live-Frame wurde technisch geprüft:
Die Seite war ohne `X-Frame-Options` und ohne blockierende
`frame-ancestors`-Direktive einbettbar, ist für die Scroll-Choreografie aber
nicht zuverlässig genug. Cross-Origin-Zugriff verhindert eine kontrollierte
interne Scrollposition; spätere Header-, Netzwerk- oder Inhaltsänderungen
könnten die Darstellung außerdem ohne Projektänderung brechen.

Verwendet werden deshalb zwei lokale, hochauflösende kanonische Captures:

- `vatra-current-desktop.webp`: 1440 × 6209 px
- `vatra-current-mobile.webp`: 390 × 11312 px

Sie wurden aus echten Browser-Viewports des öffentlichen Auftritts erzeugt,
ohne die Vatra-Codebasis zu verändern oder dort Artefakte abzulegen. Raute und
Showcase verwenden exakt diese beiden Dateien. Die Vorschau ist keine
veröffentlichte Case Study und behauptet keine Projektergebnisse. Es gibt
keine historischen Vatra-Fragmente, rekonstruierten Screens, erfundenen
Funktionen, Resultate oder Kundenstimmen.

Der Live-iframe wurde im Browser sichtbar geladen, bleibt aber wegen der
Cross-Origin-Grenze nicht kontrolliert scrollbar. Die lokale Capture-Variante
ist deshalb die belastbare Produktionsgrundlage; sie braucht keine externe
Laufzeitverbindung und dient zugleich als Poster bei verzögertem Laden.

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
alle Kapitel- und Preview-Anker, Vorwärts-/Rückwärtsscroll, Reduced Motion und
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
