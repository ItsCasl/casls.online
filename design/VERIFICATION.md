# Prototyp — Verifikation am 16.09.2026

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
| Scroll Story vorwärts | Kapitelstatus, Mikrozeile und Zähler exakt in 01 → 02 → 03 → 04 → 05 synchron |
| Scroll Story rückwärts | Identische Statusfolge 05 → 04 → 03 → 02 → 01 |
| Direkte Kapitel-Sprünge | `#strukturieren` zeigt sofort 02; `#showcase` sofort 05 |
| Fortschrittslinie | Aktives Segment bewegt sich innerhalb des Kapitels; diskreter Wechsel an der Kapitelgrenze |
| Vatra-Reveal | Zustand 01 ohne Vatra; Waldmotiv ab 02, Navigation ab 03, Seitenansicht ab 04/05; vorwärts und rückwärts korrekt |
| Vatra-Showcase | Native Seitenbewegung bei 0 / 50 / 98 % geprüft; drei unterschiedliche Positionen, Maske ohne inneren Scrollbereich |
| Zusammenarbeit | Vier diskrete Prozesszustände vorwärts, 03 → 02 → 01 rückwärts und vollständiger Endzustand geprüft |
| Mobile | Kein Pinning; fünf statische Zustandsbilder vollständig sichtbar |
| Responsive 375 / 768 / 1024 / 1440 px | Kein horizontaler Überlauf; Showcase ab Desktop sticky, auf Mobile statisch |
| `prefers-reduced-motion: reduce` | Kein Produkt-, Showcase- oder Prozess-Pinning; statische Endzustände vollständig sichtbar |
| Casls.de-Link und Kontakt | Korrekte Ziele; beide im Browser fokussierbar; zwei direkte Mail-Kontaktwege |
| JavaScript-Laufzeitfehler / schwere Browserlogs | 0 / 0 |
| Visuelle Sichtprüfung | Zustände 02–05, Showcase-Mitte/-Ende und Kooperation Anfang/Mitte/Ende geprüft |

## Grenzen

- Chromium lokal geprüft; kein vollständiger Safari-, Firefox- oder
  Realgeräte-Test und kein vollständiger Accessibility-Audit.
- Keine Feldmessung von Core Web Vitals oder produktiven Nutzungsdaten.
- Vatra Studio bleibt ein ausdrücklich geplanter Showcase. Die Vorschau setzt
  vorhandene Inhalte und Originalmedien zusammen, ist aber keine veröffentlichte
  Case Study und enthält keine behaupteten Resultate.
- Es wurde weder deployt noch gepusht.
