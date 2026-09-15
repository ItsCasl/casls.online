# Style Tile — Casls Online / 01

Editierbare Design-Referenz für den ersten Landingpage-Prototyp. Die Ansicht
unter `/style-tile` zeigt dieselben CSS-Tokens und Komponenten wie die Website.
Diese Referenz wurde vor der Landingpage-Implementierung angelegt.

## Farbwelt / echte Tokens

| CSS-Token | Wert | Verwendung |
| --- | --- | --- |
| `--ink` | `#171614` | Warmer Bühnenhintergrund, dunkle Schrift auf hellen Kapiteln |
| `--paper` | `#f0ece3` | Primärtext, heller Kontaktabschluss |
| `--muted` | `#b7b1a7` | Sekundärtext auf dunklem Grund |
| `--blue` | `#2449f2` | Elektrisches Licht, innerste Materialschicht |
| `--lilac` | `#c7baff` | Kapitel Verständnis, Links auf dunklem Grund |
| `--coral` | `#f49c88` | Kapitel Arbeit / Case-Study-Vorschau |
| `--line` | `#514d46` | Trennlinien auf dunklem Grund |

Keine kleinen blauen Texte auf schwarzem Grund. Creme auf Blau und Ink auf
Lilac/Koralle/Paper verwenden. Fokus: kontrastierende doppelte Kontur.

## Typografie

- Display und UI: `Arial, Helvetica, sans-serif`, regulär, enges Tracking.
- Redaktionelle Betonung: `Georgia, 'Times New Roman', serif`, kursiv.
- Metadaten: `ui-monospace, monospace`, 12–13 px, lockeres Tracking.
- H1: fluid von 56 bis 144 px; H2: 44 bis 112 px; Fließtext: 16–21 px.
- Systemschriften: keine externen Fontanfragen, kein Font-Swap.
- Typografische Spannung entsteht durch Größenkontrast und Wechsel von
  Grotesk zu kursiver Antiqua; Text bleibt selektierbar.

## Navigation, Button, Link

Wortmarke `casls.online` mit kleinem lilafarbenem Punkt. Navigation als echte
Anker: Arbeit → `#arbeit`, Arbeitsweise → `#methode`, Projekt besprechen →
`#kontakt`. Auf kleinen Displays bleiben Arbeit und Kontakt direkt erreichbar.

Primärer Button: Cremefläche, Ink-Text, runde Enden, mindestens 44 px hoch,
kleiner diagonaler SVG-Pfeil. Sekundärlinks: Text plus Pfeil, Unterstreichung
bei Hover; Tastaturfokus nie entfernen. Keine Effekte, die nur per Hover
Informationen zugänglich machen.

## Beispiel-Case-Study

Großformatige Korallfläche, oben „01 / Projektvorschau“, darunter „Vatra
Studio“ und explizit „Geplanter Showcase · Platzhalter“. Eine abstrakte
editorielle Bildfläche reserviert das spätere Medienformat. Sie ist kein
nachgebauter Vatra-Webauftritt und zeigt keine erfundene Arbeit. Darunter
ein natives `details` mit den austauschbaren Feldern Ausgangspunkt, Ansatz
und Einblicke. Keine Ergebniszahlen, Kundenzitate oder Live-Projekt-Links.

## Materialien, Formen und Bewegung

Ein gefaltetes Lichtblatt aus fünf rechteckigen CSS-Ebenen. Reflexion durch
lineare Farbverläufe und feine Konturen; keine Kugel, kein WebGL, keine Videos.
Das gleiche Objekt erscheint als zusammengefügte Form und als aufgefächerte
Struktur. Material bleibt rein dekorativ und für Screenreader ausgeblendet.

Motion: native Scrollposition → ein begrenzter requestAnimationFrame →
CSS-Variablen nur für sichtbare Szenen. Nur transform/opacity bewegen.
Desktop: Sticky-Bühnen für Shift und Methode, Texte außerhalb der animierten
Materialflächen. Mobile: keine Pins, reduzierte Tiefe, vertikale Erzählung.
Reduced Motion und ohne JavaScript: vollständiger statischer Lesefluss.

## Visual Story

| Scene | Visual story | Website copy |
| --- | --- | --- |
| 01 — The statement | Warme dunkle Bühne. Große Grotesk trifft kursive Antiqua. Ein gefaltetes, blau-lilafarbenes Lichtblatt schwebt neben der Haltung. | Websites, die erst verstehen. Und dann überzeugen. |
| 02 — The shift | Die fünf Schichten fächern sich räumlich auf. Eine lilafarbene Kapitelkante öffnet die Perspektive auf die Bausteine. | Bevor etwas schön wird, muss es Sinn ergeben. Verständnis. Struktur. Sprache. Design. Bewegung. |
| 03 — The proof | Korallfarbener, großformatiger Raum für den geplanten Showcase. Ein abstrakter Medienhalter zeigt ausdrücklich den Vorschauzustand. | Vatra Studio. Ein Platz für echte Einblicke. Geplanter Showcase — Inhalte folgen nach Freigabe. |
| 04 — The method | Ein ruhiger dunkler Seitentext bleibt stehen, während vier große nummerierte Schritte daran vorbeiziehen. Eine Linie verbindet sie. | Gute Gestaltung beginnt mit einer guten Frage. Zuhören → Verdichten → Gestalten → Schärfen. |
| 05 — The invitation | Helles Papier löst die dunkle Bühne ab. Großzügige Typografie, ein klarer Kontaktweg, dezente Verbindung zu Casls.de. | Was soll Ihre Website wirklich erzählen? Lassen Sie uns darüber sprechen. |

## Scroll-Pacing

Distanzen sind Richtwerte bei normaler Textgröße; Inhalte bestimmen die
Mindesthöhe. Keine fixen Texthöhen, keine verschachtelten Scrollcontainer.

| Szene | Aktive Distanz | Pinning / Textphasen | Mobile / Reduced Motion |
| --- | --- | --- | --- |
| Statement | ca. 1 Viewport-Höhe (100 svh) | Kein Pin. Haltung sofort sichtbar; Material dreht sich beim Verlassen leicht. | Text vor Material, Material kompakter; Reduced Motion statisch. |
| Shift | ca. 2.0 Viewport-Höhen | Material sticky, fünf Textzeilen laufen nativ vorbei. Schichten fächern im Verlauf auf. | Kein Pin, statisches aufgefächertes Material, alle Bausteine untereinander. |
| Proof | ca. 1.3 Viewport-Höhen | Kein Pin; Vorschau, Metadaten, aufklappbare Struktur. | Medienformat angepasst, Vorschauhinweis bleibt sichtbar. |
| Method | ca. 2.0 Viewport-Höhen | Einleitung sticky, vier klar lesbare Schritte mit Raum dazwischen. | Kein Pin, kleinere Abstände, alle Schritte im normalen Fluss. |
| Invitation | ca. 0.9 Viewport-Höhen | Kein Pin; Frage, CTA, Markenverbindung. | Vollständig statisch. |

## Inhaltliche Grenzen

Deutsch ist die einzige ausgearbeitete Sprache; kein funktionsloser EN-Schalter.
Bei späterer Übersetzung gilt vollständige DE/EN-Parität. Kontakt verwendet
nur einen vorhandenen Casls-Kontaktweg; keine erfundene Mailadresse.
