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
Produktwerdung; im Vatra-Reveal übernimmt die vorhandene Braun- und Waldwelt
schrittweise die zentrale Fläche.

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

Fünf rechteckige CSS-Ebenen bilden eine einzige wiedererkennbare Form. Ihre
Position, Ordnung, Oberfläche, Deckkraft und räumliche Neigung werden direkt
aus der nativen Scrollposition abgeleitet:

1. lose, transparente Fragmente;
2. ausgerichtete Ebenen mit gemeinsamem Raster;
3. farbige Oberfläche mit Typografie;
4. reduzierte, stabilisierte Zentralfläche;
5. einzelner, flacher Website-Frame.

Nur die fünf Kapitel der Produktwerdung verwenden ein gepinntes Objekt. Die
Scrollrichtung bleibt nativ. Beim Rückwärtsscrollen werden dieselben Zustände
deterministisch rückwärts durchlaufen. Mobile und `prefers-reduced-motion`
zeigen fünf statische Zustandsbilder im normalen Lesefluss.

Der technische Kapitelstatus wird aus dem Kapitel ermittelt, das die
Viewport-Mitte schneidet. Linker Status, rechter Zähler und die Mikrozeile am
Objekt wechseln gemeinsam in fünf diskrete Zustände; nur das aktive Segment
der Fortschrittslinie bewegt sich innerhalb eines Kapitels kontinuierlich.

## Beispiel-Case-Study

Vatra beginnt bereits in Zustand 02 innerhalb derselben Objektfläche:
atmosphärisches Waldmotiv, vorhandene Navigationsreferenz, eine zunehmend klare
Startseitenkomposition und schließlich die vollständige Case-Vorschau. Die
vertikale Ansicht setzt ausschließlich tatsächlich vorhandene Vatra-Texte und
Originalbilder ein. Im Showcase wandert sie mit dem nativen Seitenscroll durch
einen maskierten Browserframe; sie besitzt keinen eigenen Scrollbereich. Die
zentrale Konfiguration liegt in `src/content/vatra.ts`. Es werden keine
Funktionen, Projektergebnisse, Kundenaussagen oder unbestätigten Fakten
behauptet.

## Kooperationsobjekt

Die Zusammenarbeit wiederholt die Raute bewusst nicht. Eine warme, organische
Perspektive und eine blaue, rasterbasierte Perspektive starten getrennt,
rücken entlang der vier Prozessschritte zusammen und richten sich gegenseitig
aus. Erst im Endzustand spannt sich zwischen ihnen eine präzise digitale
Fläche auf. Mobile und Reduced Motion zeigen diesen lesbaren Endzustand ohne
3D-Choreografie.

## Visual Story

| Scene | Visual story | Website copy |
| --- | --- | --- |
| 01 — Verstehen | Transparente, versetzte Ebenen, Linien und räumliche Fragmente. | Ich höre zu, bevor ich gestalte. |
| 02 — Strukturieren | Die Ebenen richten sich aus; ein echtes Vatra-Waldmotiv tritt fragmentarisch ein. | Gemeinsam klären wir, was sichtbar werden soll. |
| 03 — Gestalten | Die vorhandene Vatra-Navigation macht die Oberfläche lesbar. | Ich entwickle Sprache, Farbe, Typografie und Bewegung. |
| 04 — Schärfen | Die Startseitenkomposition wird fast vollständig und die äußeren Ebenen verlieren Gewicht. | Ich prüfe jedes Detail und entferne Unnötiges. |
| 05 — Der fertige Auftritt | Dieselbe Form schließt sich zur vollständigen Vatra-Referenzansicht. | Aus vielen Entscheidungen wird ein präziser digitaler Rahmen. |

## Scroll-Pacing

| Szene | Aktive Distanz | Pinning / Textphasen | Mobile / Reduced Motion |
| --- | --- | --- | --- |
| Verstehen | ca. 1,1 Viewport-Höhen | Objekt gepinnt; Fragmente reagieren leicht auf den nativen Verlauf. | Statisches, deutlich aufgefächertes Zustandsbild. |
| Strukturieren | ca. 1,1 Viewport-Höhen | Objekt bleibt dasselbe; Ebenen richten sich kontinuierlich aus. | Statisches, geordnetes Ebenenbild. |
| Gestalten | ca. 1,1 Viewport-Höhen | Raster, Farbe und Typografie treten schrittweise hervor. | Statische farbige Oberfläche. |
| Schärfen | ca. 1,1 Viewport-Höhen | Äußere Ebenen verschwinden, Bewegung wird ruhiger. | Statische Zentralfläche mit reduzierten Ebenen. |
| Fertiger Auftritt | ca. 1,9 Viewport-Höhen | Die Form kippt in die Fläche und öffnet die vollständige Vatra-Referenzansicht. | Statischer finaler Frame; normaler Lesefluss. |
| Vatra-Showcase | ca. 2,4 Viewport-Höhen | Der Browserframe bleibt im Abschnitt stehen; die vertikale Ansicht folgt dem Seitenscroll. | Vollständige statische Vorschau ohne inneren Scrollbereich. |
| Zusammenarbeit | vier Prozessschritte | Zwei Perspektiven nähern sich, richten sich aus und bilden eine gemeinsame Fläche. | Ruhiger, vollständig lesbarer Endzustand. |

## Inhaltliche Grenzen

Deutsch ist die einzige ausgearbeitete Sprache; ein funktionsloser
Sprachschalter wird nicht gezeigt. Bei einer späteren englischen Fassung gilt
vollständige DE/EN-Parität für Inhalt, Links, Metadaten und Accessibility.
