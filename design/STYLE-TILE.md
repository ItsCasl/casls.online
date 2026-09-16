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
| `--coral` | `#f49c88` | Geplanter Showcase-Raum |
| `--line` | `#514d46` | Trennlinien auf dunklem Grund |

Creme bleibt die primäre Schriftfarbe auf dunklen Flächen. Blau trägt die
Produktwerdung; Koralle ist ausschließlich dem Showcase-Kapitel vorbehalten.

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

## Beispiel-Case-Study

Der korallfarbene Bereich übernimmt den finalen digitalen Frame als größere
Vorschaufläche. `Vatra Studio` ist eindeutig als geplanter Showcase und
Platzhalter markiert. Es werden keine Projektergebnisse, Screenshots,
Kundenaussagen oder unbestätigten Fakten behauptet.

## Visual Story

| Scene | Visual story | Website copy |
| --- | --- | --- |
| 01 — Verstehen | Transparente, versetzte Ebenen, Linien und räumliche Fragmente. | Ich höre zu, bevor ich gestalte. |
| 02 — Strukturieren | Die Ebenen richten sich an einem gemeinsamen Raster aus. | Gemeinsam klären wir, was sichtbar werden soll. |
| 03 — Gestalten | Blau, Lila, Typografie und Tiefe bilden eine erkennbare Oberfläche. | Ich entwickle Sprache, Farbe, Typografie und Bewegung. |
| 04 — Schärfen | Äußere Ebenen verlieren Gewicht; die zentrale Fläche wird ruhig. | Ich prüfe jedes Detail und entferne Unnötiges. |
| 05 — Der fertige Auftritt | Dieselbe Form schließt sich zu einem digitalen Frame und öffnet den geplanten Showcase. | Aus vielen Entscheidungen wird ein präziser digitaler Rahmen. |

## Scroll-Pacing

| Szene | Aktive Distanz | Pinning / Textphasen | Mobile / Reduced Motion |
| --- | --- | --- | --- |
| Verstehen | ca. 1,1 Viewport-Höhen | Objekt gepinnt; Fragmente reagieren leicht auf den nativen Verlauf. | Statisches, deutlich aufgefächertes Zustandsbild. |
| Strukturieren | ca. 1,1 Viewport-Höhen | Objekt bleibt dasselbe; Ebenen richten sich kontinuierlich aus. | Statisches, geordnetes Ebenenbild. |
| Gestalten | ca. 1,1 Viewport-Höhen | Raster, Farbe und Typografie treten schrittweise hervor. | Statische farbige Oberfläche. |
| Schärfen | ca. 1,1 Viewport-Höhen | Äußere Ebenen verschwinden, Bewegung wird ruhiger. | Statische Zentralfläche mit reduzierten Ebenen. |
| Fertiger Auftritt | ca. 1,1 Viewport-Höhen | Die Form kippt in die Fläche und wird zum Website-Frame. | Statischer finaler Frame; normaler Lesefluss. |

## Inhaltliche Grenzen

Deutsch ist die einzige ausgearbeitete Sprache; ein funktionsloser
Sprachschalter wird nicht gezeigt. Bei einer späteren englischen Fassung gilt
vollständige DE/EN-Parität für Inhalt, Links, Metadaten und Accessibility.
