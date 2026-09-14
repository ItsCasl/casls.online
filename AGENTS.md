# AGENTS.md

## Projektzweck und Umfang

`casls.online` ist die eigenständige technische und redaktionelle Grundlage für künftige, hochwertige Webdesign-Angebote von Casls. Es ergänzt `casls.de`, ersetzt dessen Data-Analytics- und Data-Science-Angebot jedoch nicht. Verbindungen zwischen beiden Marken bleiben dezent und klar: `casls.online` kann auf Daten & Strategie bei `casls.de` verweisen; die Gegenrichtung verweist auf Webdesign bei `casls.online`.

Dieses Repository enthält eine statische Next.js-Marketingseite. Keine Backends, Datenbanken, Authentifizierung, CMS-Integrationen oder Hosting-Konfigurationen ergänzen, außer ein Auftrag verlangt sie ausdrücklich.

Vatra Studio ist ein möglicher zukünftiger Showcase. Bis bestätigte Inhalte vorliegen, darf es nur als neutraler Platzhalter in Struktur oder Dokumentation auftauchen.

## Bestehende Nutzeränderungen schützen

- Vor jeder Änderung Repository-Stamm, Branch, HEAD, `git status` und lokale Anweisungen prüfen.
- Bestehende oder neu bemerkte Änderungen gehören dem Nutzer. Nie verwerfen, resetten, überschreiben, verschieben oder ungefragt stagen.
- Keine destruktiven Git-Befehle verwenden. Kein `git add .` und kein `git add -A`.
- Änderungen klein halten, nur auf den Auftrag begrenzen und vor dem Staging einzeln prüfen.

## Git, Commits und Remotes

- Nur konkret geprüfte Dateien mit expliziten Pfaden stagen.
- Commits sind klein, zusammenhängend und beschreiben die Änderung im Imperativ.
- Nicht pushen, deployen, taggen, Branch-Historie umschreiben oder Remotes ändern, ohne einen ausdrücklichen Auftrag beziehungsweise eindeutig verfügbaren Zugang.
- Remote-URLs, GitHub-Organisationen, Accounts und Berechtigungen niemals raten oder erfinden.
- Nach jeder Änderung `git diff --check` ausführen. Vor einem Commit zusätzlich Status und den zu stagenenden Diff prüfen.

## Secrets und Umgebungen

- `.env`-Dateien, Tokens, Zugangsdaten, Schlüssel und reale Kunden- oder Personendaten niemals lesen, ausgeben oder committen.
- Neue Konfiguration wird über dokumentierte Variablennamen in `.env.example` vorbereitet – nie über echte Werte.
- Secrets gehören ausschließlich in den Hosting- oder CI-Secret-Store und nicht in Quellcode, Dokumentation oder Commits.

## Inhalt und Marke

- Keine Kunden, Referenzen, Testimonials, Integrationen, Preise, Kennzahlen, Ergebnisse oder Versprechen erfinden.
- Webdesign als individueller Prozess darstellen, der aus dem Verständnis des jeweiligen Geschäfts entwickelt wird; keine Conversion-, Umsatz-, Forecast-, KPI-, Cashflow- oder Erfolgsgarantien behaupten.
- Die künftige visuelle Sprache darf eigenständig, farbiger und editorialer als `casls.de` sein, ohne daraus bereits eine finale Markenkommunikation abzuleiten.
- Sobald mehrsprachige Inhalte entstehen, müssen deutsche und englische Fassung in Aussage, Informationsgehalt, Links, Metadaten und Accessibility-Hinweisen materiell gleichwertig bleiben.

## Architektur und Qualität

- Next.js App Router, TypeScript und statische, komponentenbasierte Inhalte bevorzugen.
- Semantisches HTML, sichtbare Tastaturfokusse, ausreichende Kontraste, sinnvolle Dokumenttitel/-beschreibungen sowie `robots.ts` und `sitemap.ts` erhalten oder ergänzen.
- Neue Abhängigkeiten nur bei klarem Nutzen hinzufügen; aktuelle, gut dokumentierte und Vercel-kompatible Pakete bevorzugen.
- Vor Abschluss mindestens `npm run lint`, `npm run typecheck`, `npm run build` und `git diff --check` ausführen, soweit verfügbar. Fehler aus eigenen Änderungen beheben.

## Abschlussstatus

Jede Abschlussantwort beginnt mit genau einem dieser Präfixe:

- `COMMITTED:` Commit-Hash, geprüfte Ergebnisse und finaler Git-Status.
- `DONE:` umgesetztes Ergebnis, geprüfte Ergebnisse und finaler Git-Status, wenn kein Commit verlangt oder sinnvoll war.
- `TEST_FAILED:` exakte fehlgeschlagene Tests, konkrete Ursache und unveränderter Git-Status.
- `BLOCKED:` konkreter externer Berechtigungs-, Abhängigkeits- oder Entscheidungsblocker.
- `UNVERIFIED:` exakter nicht verifizierbarer Lauf, Grund und finaler Git-Status.

Nicht mit angeblich noch laufender Hintergrundarbeit abschließen. Ohne verifizierten Exit-Code ist der Abschluss `UNVERIFIED:`.
