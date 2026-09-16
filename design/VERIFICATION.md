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
| Scroll Story vorwärts | Zustände 01 → 02 → 03 → 04 → 05 erreicht |
| Scroll Story rückwärts | Identische CSS-Zustände 05 → 04 → 03 → 02 → 01 |
| Mobile | Kein Pinning; fünf statische Zustandsbilder vollständig sichtbar |
| `prefers-reduced-motion: reduce` | Kein Pinning; fünf statische Zustandsbilder vollständig sichtbar |
| Casls.de-Link und Kontakt | Korrekte Ziele; beide im Browser fokussierbar; zwei direkte Mail-Kontaktwege |
| JavaScript-Laufzeitfehler / schwere Browserlogs | 0 / 0 |
| Visuelle Sichtprüfung | Opening, mittlere Produktphase, finaler Frame und Mobile-Hero geprüft |

## Grenzen

- Chromium lokal geprüft; kein vollständiger Safari-, Firefox- oder
  Realgeräte-Test und kein vollständiger Accessibility-Audit.
- Keine Feldmessung von Core Web Vitals oder produktiven Nutzungsdaten.
- Vatra Studio bleibt ein ausdrücklich markierter Platzhalter.
- Es wurde weder deployt noch gepusht.
