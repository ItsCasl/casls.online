import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "@/components/arrow";
import { CasePreview } from "@/components/case-study";
import { ProductObject } from "@/components/product-object";
import { BrandLogo } from "@/components/site-header";

export const metadata: Metadata = { title: "Style Tile / 01", robots: { index: false, follow: false } };

const colors = ["ink", "paper", "muted", "blue", "lilac", "coral", "line"];
export default function StyleTile() {
  return (
    <main className="style-tile section-pad">
      <header><BrandLogo /><Link className="text-link" href="/">Zum Prototyp<Arrow /></Link></header>
      <p className="eyebrow">Design reference / 01</p>
      <h1>Websites with<br /><em>a point of view.</em></h1>
      <p>Warme Dunkelheit, präzise Farbe, redaktionelle Typografie. Editierbare Referenz für Casls Online.</p>
      <section aria-labelledby="colors-title"><h2 id="colors-title">01 / Farbe</h2><div className="swatches">{colors.map((color) => <div key={color}><span style={{ background: "var(--" + color + ")" }} /><code>--{color}</code></div>)}</div></section>
      <section aria-labelledby="type-title"><h2 id="type-title">02 / Typografie</h2><p className="type-sample">Erst verstehen.<br /><em>Dann überzeugen.</em></p><p>Arial / Helvetica — Georgia Italic — UI Monospace. Systemschriften ohne externe Anfragen.</p></section>
      <section aria-labelledby="ui-title"><h2 id="ui-title">03 / Interaktion</h2><div className="tile-controls"><a className="button button-light" href="mailto:the@casls.de">Projekt besprechen<Arrow /></a><Link className="text-link" href="/#arbeit">Arbeit ansehen<Arrow /></Link></div></section>
      <section aria-labelledby="material-title"><h2 id="material-title">04 / Material → Produkt</h2><ProductObject final /><p>Dieselben fünf CSS-Flächen entwickeln sich über sechs Zustände vom ruhigen Ausgangspunkt zum digitalen Frame. Mobile und reduzierte Bewegung zeigen die Zustände als statische Abfolge.</p></section>
      <section aria-labelledby="case-tile-title"><h2 id="case-tile-title">05 / Case-Study-Fläche</h2><CasePreview /><p>Maskierte Vorschau des aktuellen Vatra-Startseitenflusses aus realen Inhalten und Medien. Noch keine veröffentlichte Case Study.</p></section>
    </main>
  );
}
