# casls.online

Technische Grundlage für ein eigenständiges, zukünftiges Casls-Angebot für individuell entwickelte Webdesign-Projekte. Die Seite wird mit Next.js, TypeScript und dem App Router gebaut und ist bewusst ohne Backend, Datenbank, Authentifizierung oder CMS gehalten.

Der derzeitige Inhalt ist nur ein technischer Platzhalter. Ausgearbeitete Markenkommunikation, Case Studies oder Kundenversprechen gehören nicht zu diesem Ausgangsstand.

## Lokale Entwicklung

Voraussetzung: Node.js 20.9 oder neuer und npm.

```bash
npm install
npm run dev
```

Danach ist die Seite standardmäßig unter `http://localhost:3000` erreichbar.

## Qualitätsprüfungen

```bash
npm run lint
npm run typecheck
npm run build
git diff --check
```

`npm run check` führt Linting, Typprüfung und Production-Build nacheinander aus.

## GitHub- und Hosting-Workflow

1. Ein passendes GitHub-Repository mit einem verifizierten Zugriff anlegen oder verbinden.
2. Den geprüften Branch gezielt committen und pushen; keine unbeteiligten Nutzeränderungen einschließen.
3. Das Repository in einem Vercel-Projekt importieren. Die vorhandenen `build`- und `start`-Skripte entsprechen dem üblichen Next.js-Workflow; zusätzliche Hosting-Konfiguration ist aktuell nicht erforderlich.
4. Erst nach einem separaten Auftrag Umgebung, Domain/DNS und Deployment konfigurieren.

Domain/DNS (einschließlich IONOS oder Cloudflare) und ein Deployment sind ausdrücklich nicht Teil dieses Schritts.

## Struktur

- `src/app/`: Routen, globale Styles und technische SEO-Dateien.
- `src/components/`: wiederverwendbare UI-Bausteine.
- `src/content/`: zentral gepflegte, statische Inhalte und Links.
- `AGENTS.md`: verbindliche Arbeits-, Sicherheits- und Qualitätsregeln.
