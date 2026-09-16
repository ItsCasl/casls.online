import { Arrow } from "@/components/arrow";
import { CaseStudy } from "@/components/case-study";
import { CollaborationObject } from "@/components/collaboration-object";
import { ProductStory } from "@/components/product-story";
import { ScrollMotion } from "@/components/scroll-motion";
import { BrandLogo, SiteHeader } from "@/components/site-header";
import { site } from "@/content/site";

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#inhalt">Zum Inhalt</a>
      <div id="anfang" className="opening">
        <SiteHeader />
        <main id="inhalt">
          <ProductStory />
          <CaseStudy />

          <section id="methode" className="method section-pad" data-method-story data-collaboration-stage="1" aria-labelledby="method-title">
            <div className="method-intro">
              <p className="eyebrow">06 / {site.method.eyebrow}</p>
              <h2 id="method-title">{site.method.title[0]}<br /><em>{site.method.title[1]}</em></h2>
              <p className="method-description">{site.method.description}</p>
              <CollaborationObject />
            </div>
            <ol className="method-steps">
              {site.method.steps.map((step, index) => (
                <li data-method-step key={step.title}>
                  <span className="step-number" aria-hidden="true">0{index + 1}</span>
                  <div><p className="eyebrow">{step.label}</p><h3>{step.title}</h3><p>{step.text}</p></div>
                </li>
              ))}
            </ol>
          </section>

          <section id="kontakt" className="invitation section-pad" aria-labelledby="invitation-title">
            <p className="eyebrow">07 / {site.invitation.eyebrow}</p>
            <h2 id="invitation-title">{site.invitation.title[0]}<br /><em>{site.invitation.title[1]}</em></h2>
            <div className="invitation-bottom">
              <p>{site.invitation.description}</p>
              <div><a className="button" href={site.links.contact}>{site.invitation.action}<Arrow /></a><span className="contact-note">{site.invitation.contactNote}</span></div>
            </div>
          </section>
        </main>
        <footer className="site-footer section-pad">
          <div className="footer-brand"><a href="#anfang" aria-label={site.footer.backToTop}><BrandLogo /></a><p>{site.footer.signature}</p></div>
          <a className="text-link" href={site.links.dataAndStrategy}>{site.footer.connection}<span>casls.de</span><Arrow /></a>
          <a className="back-top" href="#anfang" aria-label={site.footer.backToTop}><Arrow /></a>
        </footer>
      </div>
      <ScrollMotion />
    </>
  );
}
