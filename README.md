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
Typografie, Komponenten, Materialien und Scroll-Pacing. Die Referenz wurde vor
der Landingpage angelegt. Die fünf Akte sind Statement, Shift, Proof, Method
und Invitation.

- `src/content/site.ts`: zentrale deutschsprachige Website-Texte und Linkziele.
- `src/app/tokens.css`: Farben, Materialfarben, Schriftfamilien und Seitenränder.
- `src/app/globals.css`: Layout, Komponenten, responsive und reduzierte Bewegung.
- `src/components/light-sheets.tsx`: dekoratives Lichtblatt aus fünf CSS-Ebenen.
- `src/components/scroll-motion.tsx`: einzige eigene Client-Komponente.
- `src/components/case-study.tsx`: austauschbare Vorschau und native Detailansicht.
- `src/app/style-tile/page.tsx`: Design-Ansicht mit echten Website-Komponenten
  (nicht zur Indexierung bestimmt).

Die Seite verwendet Systemschriften und CSS-Materialien, keine entfernten
Fonts, Stockbilder, Videos, generierten Assets oder neue Laufzeitabhängigkeiten.
Next.js rendert Seiten und Inhalte statisch vor. Es gibt kein Backend, CMS,
Formular-Backend oder Tracking.

## Scroll-Verhalten

Der Browser behält die native Scrollrichtung und die Anker-Navigation. Ab
901 px Breite bleiben die Materialkomposition im zweiten Akt und die
Methodeneinleitung zeitweise per CSS sticky stehen. Ein IntersectionObserver
begrenzt die Scroll-Berechnungen auf sichtbare Szenen; requestAnimationFrame
aktualisiert nur CSS-Variablen für die dekorativen Transformationen.

Bis 900 px Breite entfallen Pinning und JavaScript-Choreografie.
`prefers-reduced-motion: reduce` deaktiviert Transformationen durch Scrollen,
Transitions und Sticky-Phasen. Text wird niemals für Animationen ausgeblendet.
Auch ohne JavaScript bleiben alle fünf Akte, Ankerlinks und das native
`details` der Projektvorschau bedienbar.

## Bewusste Platzhalter

Vatra Studio ist ausschließlich als **geplanter Showcase** gekennzeichnet.
Die abstrakte Vorschau ist kein Projektscreenshot und keine behauptete
Kundenarbeit. Ausgangspunkt, Ansatz und Einblicke müssen durch bestätigte
Projektinformationen und freigegebene Medien ersetzt werden. Es gibt keine
erfundenen Resultate oder Kundenstimmen.

Der Kontakt-Button führt zum vorhandenen Kontaktbereich
`https://casls.de/#contact` (öffentlicher Kontaktanker am 15.09.2026 geprüft).
Es wurde keine neue Mailadresse oder Selbstbedienungsfunktion erfunden.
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
