# Style Tile — Casls Online / 02

Editierbare Design-Referenz für den weiterentwickelten Landingpage-Prototyp.
Die Ansicht unter `/style-tile` verwendet dieselben Tokens und Komponenten wie
die Website.

## Farbwelt / echte Tokens

| CSS-Token | Wert | Verwendung |
| --- | --- | --- |
| `--ink` | `#171614` | Warme, fast schwarze Bühne |
| `--paper` | `#f0ece3` | Primärtext und heller Kontaktabschluss |
| `--muted` | `#b7b1a7` | Sekundärtext auf dunklem Grund |
| `--blue` | `#2449f2` | Elektrisches Licht und digitale Oberfläche |
| `--lilac` | `#c7baff` | Konturen, Orientierung und Fokus |
| `--coral` | `#f49c88` | Sekundärer warmer Akzent |
| `--line` | `#514d46` | Trennlinien auf dunklem Grund |

Creme bleibt die primäre Schriftfarbe auf dunklen Flächen. Blau trägt die
Produktwerdung; im Vatra-Reveal übernimmt ausschließlich die visuelle Welt des
kanonischen aktuellen Vatra-Captures schrittweise die zentrale Fläche.

## Typografie

- Display und UI: `Arial, Helvetica, sans-serif`, regulär, enges Tracking.
- Redaktionelle Betonung: `Georgia, 'Times New Roman', serif`, kursiv.
- Metadaten: `ui-monospace, monospace`, 9–12 px, lockeres Tracking.
- Die Headline lautet exakt `Websites with a point of view.`.
- Systemschriften vermeiden externe Font-Anfragen und Layout-Shifts.

## Navigation, Button und Link

Oben links steht ausschließlich das vorhandene offizielle Casls-Logo mit
Pantherkopf. Oben rechts führt `Für Daten & Strategie ↗` zu `https://casls.de`.
Der primäre Kontakt ist ein echter `mailto:the@casls.de`-Link; es gibt kein
Formular und keine Erfolgsmeldungs-Attrappe. Alle Ziele haben sichtbaren
Tastaturfokus und mindestens 44 px Bedienhöhe.

## Materialien, Formen und Bewegung

Mehrere rechteckige CSS-Ebenen bilden eine einzige wiedererkennbare Form. Ihre
Position, Ordnung, Oberfläche, Deckkraft und räumliche Neigung werden direkt
aus der nativen Scrollposition abgeleitet:

0. Zuhören: offener, räumlicher Ausgangspunkt;
1. Perspektiven sammeln: lose, transparente Fragmente;
2. Verdichten: ausgerichtete Ebenen mit gemeinsamem Raster;
3. Gestalten: farbige Oberfläche mit Typografie;
4. Schärfen: reduzierte, stabilisierte Zentralfläche;
5. der fertige Auftritt: vor Kapitelbeginn bereits eingerasteter, flacher Website-Frame.

Nur die sechs Kapitel der Produktwerdung verwenden ein gepinntes Objekt. Die
Scrollrichtung bleibt nativ. Beim Rückwärtsscrollen werden dieselben Zustände
deterministisch rückwärts durchlaufen. Mobile zeigt sechs reduzierte
Zustandsbilder im normalen Lesefluss. `prefers-reduced-motion` zeigt den
stabilen, fertig eingerasteten Endzustand ohne choreografierte Transformation.

Der technische Kapitelstatus wird aus dem Kapitel ermittelt, das die
Viewport-Mitte schneidet. Linker Status, rechter Zähler und die Mikrozeile am
Objekt wechseln gemeinsam in sechs diskrete Zustände; nur das aktive Segment
der Fortschrittslinie bewegt sich innerhalb eines Kapitels kontinuierlich.

## Beispiel-Case-Study

Vatra beginnt in Zustand 02 innerhalb derselben Objektfläche. Alle sichtbaren
Vatra-Zustände sind Ausschnitte derselben kanonischen Desktop- bzw.
Mobile-Aufnahme des aktuellen öffentlichen Auftritts vom 16.09.2026. Es gibt
keine nachgebauten Vatra-Komponenten, approximierte Navigation, neu
kombinierten Medien oder historischen Varianten.

Im Showcase wandert dieselbe vertikale Capture-Quelle mit dem nativen
Seitenscroll durch einen maskierten Browserframe; sie besitzt keinen eigenen
Scrollbereich. Die Preview-Navigation basiert auf im aktuellen Auftritt
gemessenen Positionen für Einstieg, Warum Vatra, Entstehung, Modelle,
Lieferung und Anfrage. Die zentrale Konfiguration liegt in
`src/content/vatra.ts`. Es werden keine Funktionen, Projektergebnisse,
Kundenaussagen oder unbestätigten Fakten behauptet.

## Visual Story

| Scene | Visual story | Website copy |
| --- | --- | --- |
| 00 — Zuhören | Ein offener Raum aus Material, Linien und ersten Beziehungen. | Ich spreche mit Ihnen über Ihr Geschäft, Ihre Menschen und den Kontext. Was soll bleiben? Was soll sich verändern? |
| 01 — Perspektiven sammeln | Transparente, versetzte Ebenen machen unterschiedliche Blickwinkel sichtbar. | Ich sammle, was Ihr Geschäft prägt — und was der Auftritt künftig leisten soll. |
| 02 — Verdichten | Ein echter Ausschnitt des aktuellen Vatra-Einstiegs tritt fragmentarisch ein. | Gemeinsam klären wir, was sichtbar werden soll. Aus losen Ebenen entstehen Hierarchie, Rhythmus und eine klare Komposition. |
| 03 — Gestalten | Ein echter aktueller UI-/Inhaltsausschnitt macht den digitalen Rahmen lesbar. | Ich entwickle Sprache, Farbe, Typografie und Bewegung als zusammenhängende Oberfläche. |
| 04 — Schärfen | Ein weiterentwickelter Ausschnitt der aktuellen Seite wird sichtbar; die äußeren Ebenen verlieren Gewicht. | Ich prüfe jedes Detail und entferne Unnötiges. |
| 05 — Der fertige Auftritt | Dieselbe Form ist vor der Überschrift vollständig zur aktuellen Vatra-Startansicht eingerastet. | Aus vielen Entscheidungen wird ein präziser digitaler Rahmen. |

## Scroll-Pacing

| Szene | Aktive Distanz | Pinning / Textphasen | Mobile / Reduced Motion |
| --- | --- | --- | --- |
| Zuhören | ca. 1,1 Viewport-Höhen | Objekt gepinnt; der offene Ausgangspunkt reagiert leicht auf den nativen Verlauf. | Statisches, deutlich aufgefächertes Zustandsbild. |
| Perspektiven sammeln | ca. 1,1 Viewport-Höhen | Fragmente und Blickwinkel bleiben offen und räumlich. | Statisches Fragmentbild. |
| Verdichten | ca. 1,1 Viewport-Höhen | Objekt bleibt dasselbe; Ebenen richten sich kontinuierlich aus. | Statisches, geordnetes Ebenenbild. |
| Gestalten | ca. 1,1 Viewport-Höhen | Raster, Farbe und Typografie treten schrittweise hervor. | Statische farbige Oberfläche. |
| Schärfen | ca. 1,1 Viewport-Höhen | Äußere Ebenen verschwinden; im letzten Fünftel richten sich Frame und Capture aus und schließen. | Statische Zentralfläche mit reduzierten Ebenen. |
| Fertiger Auftritt | ca. 1,9 Viewport-Höhen | Der Frame ist vor der Leseposition bereits final positioniert und bleibt in einem ruhigen Hold. | Statischer finaler Frame; normaler Lesefluss. |
| Vatra-Showcase | 5,2 Viewport-Höhen | Der Browserframe bleibt gepinnt; die vertikale Capture-Quelle läuft zweimal durch. Am internen Zykluswechsel liegt ein kurzer weicher Fade, danach folgt Abschnitt 07 normal. | Vereinfachter Einzel-Durchlauf ohne äußere Parallax; Reduced Motion zeigt einen stabilen Frame. |

## Inhaltliche Grenzen

Deutsch ist die einzige ausgearbeitete Sprache; ein funktionsloser
Sprachschalter wird nicht gezeigt. Bei einer späteren englischen Fassung gilt
vollständige DE/EN-Parität für Inhalt, Links, Metadaten und Accessibility.
