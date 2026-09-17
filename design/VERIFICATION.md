# Prototyp — Verifikation am 17.09.2026

Der Produktions-Build und die Browserprüfung wurden aus einer isolierten Kopie
des aktuellen Arbeitsbaums ausgeführt. So blieb die bereits vorhandene
Nutzeränderung in `next-env.d.ts` während des Build-Laufs unangetastet.

| Prüfung | Ergebnis |
| --- | --- |
| ESLint mit maximal 0 Warnungen | Exit 0 |
| TypeScript `tsc --noEmit` | Exit 0 |
| Next.js Production-Build | Exit 0; Landingpage und Style Tile statisch vorgerendert |
| `git diff --check` | Ohne Whitespace-Fehler |
| Chromium bei 375 / 768 / 1024 / 1440 px | Kein horizontaler Überlauf; exakte H1 vorhanden; Logo geladen |
| Scroll Story vorwärts | Kapitelstatus, Mikrozeile und Zähler exakt in 00 → 01 → 02 → 03 → 04 → 05 synchron |
| Scroll Story rückwärts | Identische Statusfolge 05 → 04 → 03 → 02 → 01 → 00 |
| Direkte Kapitel-Sprünge | `#verdichten` zeigt Zustand 02 |
| Fortschrittslinie | Aktives Segment bewegt sich innerhalb des Kapitels; diskreter Wechsel an der Kapitelgrenze |
| Vatra-Quelle | Öffentliche Seite `https://vatrastudio.de/de` geprüft; Live-Einbettung möglich, wegen Cross-Origin-Steuerung und externer Laufzeitabhängigkeit bewusst nicht verwendet |
| Live-iframe-Browsercheck | Öffentliche Seite füllt den 1440 × 900-iframe sichtbar; der fremde Dokumentinhalt bleibt erwartungsgemäß cross-origin nicht zugreifbar |
| Kanonische Captures | Desktop 1440 × 6209 und Mobile 390 × 11312; beide aus echten, gescrollten Browser-Viewports zusammengesetzt und lokal unverändert verwendet |
| Vatra-Reveal | Zustände 00/01 ohne Vatra; 02/03/04 mit realen Ausschnitten derselben kanonischen Quelle; 05 mit aktuellem Einstieg; vorwärts und rückwärts korrekt |
| Docking 04 → 05 | Vor der Kapitelgrenze finaler Maßstab, Position und Rotation erreicht; Kapitel 05 hält stabil; rückwärts bleibt der Frame zunächst geschlossen und löst sich erst nach Verlassen der Docking-Zone |
| Vatra-Showcase | Einstieg, Warum Vatra, Entstehung, Modelle, Lieferung und Anfrage an gemessenen realen Seitenpositionen geprüft; unterschiedliche Capture-Positionen, Maske ohne inneren Scrollbereich |
| Showcase-Fokus | `520svh` Scrollraum; Browserframe bei allen Sequenzpunkten sticky und zentriert im Viewport |
| Showcase-Loop | Zwei vollständige Durchläufe derselben Capture-Quelle; interner Reset bei ca. 50 % mit weichem Fade, kein harter Sprung; Ende führt in Abschnitt 07 |
| Schnelles Scrollen | Direkter Sprung zum Ende und zurück zum Anfang geprüft; keine Scrollsperre, kein verschachtelter interaktiver Scrollbereich |
| Äußerer Frame | Parallax-Tiefenwerte ändern sich über den Verlauf; innerer Capture-Transform bleibt ausschließlich der vertikalen Seitenposition vorbehalten |
| Preview-Navigation | Start, Modelle und Anfrage per nativem Anker geprüft; aktiver Eintrag folgt dem Ziel |
| Mobile | Kein Produkt-Pinning; sechs statische Zustandsbilder im Lesefluss |
| Responsive 375 / 768 / 1024 / 1440 px sowie 812 × 375 quer | Kein horizontaler Überlauf; Showcase sticky; Preview-Anker und aktive Navigation synchron |
| `prefers-reduced-motion: reduce` | Kein Produkt-, Showcase- oder Prozess-Pinning; statische Endzustände vollständig sichtbar |
| Casls.de-Link und Kontakt | Korrekte Ziele; beide im Browser fokussierbar; zwei direkte Mail-Kontaktwege |
| Vatra-Link im Browserbalken | `vatrastudio.de ↗` mit `https://vatrastudio.de/de`, neuem Tab, sicheren Rel-Attributen und sichtbarer Fokusregel |
| JavaScript-Laufzeitfehler / schwere Browserlogs | 0 / 0 |
| Vatra-Medien | Ausschließlich die zwei kanonischen aktuellen Captures geladen; keine rekonstruierten Vatra-Knoten oder Referenzen auf alte Assets |
| Direkter Browservergleich | Öffentliche Vatra-Seite neben Casls Online bei Einstieg, Prozess und Lieferung geprüft; Hero, Navigation, Bildkomposition, Prozesskarten, Lieferungsbereich und Typografie stimmen als Capture-Ausschnitte überein |
| Visuelle Sichtprüfung | Docking und Zustand 05 sowie Showcase-Einstieg, -Entstehung, -Lieferung, -Anfrage und Mobile geprüft |

## Grenzen

- Chromium lokal geprüft; kein vollständiger Safari-, Firefox- oder
  Realgeräte-Test und kein vollständiger Accessibility-Audit.
- Keine Feldmessung von Core Web Vitals oder produktiven Nutzungsdaten.
- Die lokalen Captures sind ein kontrollierter Stand vom 16.09.2026 und
  aktualisieren sich bewusst nicht automatisch mit der öffentlichen Seite.
  Eine spätere Inhaltsänderung auf Vatra erfordert neue kontrollierte Captures.
- Der im Capture sichtbare Browser-Scrollbar ist Teil der pixelgetreuen Quelle;
  der Casls-Frame selbst besitzt keinen interaktiven inneren Scrollbereich.
- Vatra Studio bleibt ein ausdrücklich geplanter Showcase. Die Vorschau ist
  keine veröffentlichte Case Study und enthält keine behaupteten Resultate.
- Es wurde weder deployt noch gepusht.
