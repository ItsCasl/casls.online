import { SiteHeader } from "@/components/site-header";

export default function HomePage() {
  return (
    <main>
      <SiteHeader />
      <section className="intro" aria-labelledby="page-title">
        <p className="eyebrow">Website-Grundlage</p>
        <h1 id="page-title">Casls Online entsteht.</h1>
        <p className="lede">
          Dieses Projekt bildet die technische Basis für künftige, individuell
          entwickelte Webdesign-Auftritte.
        </p>
      </section>
    </main>
  );
}
