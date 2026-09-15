# Prototyp — Verifikation am 15.09.2026

Geprüft wurde der lokale Next.js-Produktions-Build auf Port 3107.

| Prüfung | Ergebnis |
| --- | --- |
| ESLint mit maximal 0 Warnungen | Exit 0 |
| TypeScript `tsc --noEmit` | Exit 0 |
| Next.js Production-Build | Exit 0; Landingpage und Style Tile statisch vorgerendert |
| `git diff --check` | Ohne Whitespace-Fehler |
| 375 / 768 / 1024 / 1440 px | Kein horizontaler Überlauf; fünf Szenen, eine H1, alle lokalen Anker vorhanden |
| axe-core: WCAG 2 A/AA und 2.1 AA | 0 gemeldete Verstöße bei allen vier Breiten |
| Kontaktanker per Klick | `#kontakt` bei allen vier Breiten erreicht |
| Case-Study-Details per Tastatur | Enter öffnet Details; sichtbarer Fokus |
| JavaScript-Laufzeitfehler | 0 im finalen Vier-Viewport-Test |
| Reduced Motion | Beide Sticky-Elemente statisch, Scroll-Variable entfernt |
| JavaScript tatsächlich deaktiviert | Kein Next-Client-Runtime-Objekt; alle fünf Szenen, Kontaktanker und native Details funktionieren |
| Style Tile bei 375 px | HTTP 200, kein horizontaler Überlauf, `noindex` gesetzt |

Visuelle Screenshots wurden mit einem isolierten Chromium-Testbrowser bei
allen Zielbreiten geprüft. Zusätzlich wurde die aufgefächerte Sticky-Szene
im Scrollverlauf kontrolliert. Der Abschlusslauf verwendete Playwright mit
frischen Browser-Kontexten; die No-JS-Prüfung setzte
`javaScriptEnabled: false`. Es wurden keine Test- oder Motion-Abhängigkeiten
zum Projekt hinzugefügt.

## Grenzen

- Chromium lokal geprüft; kein vollständiger Safari-, Firefox- oder
  Realgeräte-Test, kein vollständiger Accessibility-Audit.
- Keine Feldmessung von Core Web Vitals oder produktiven Nutzungsdaten.
- Vatra Studio bleibt ein ausdrücklich markierter Platzhalter.
- Kontakt führt zum bestehenden Bereich auf Casls.de; kein eigenes Formular.
- Kein Push, Deployment oder Domain-/DNS-Schritt Bestandteil dieses Prototyps.
