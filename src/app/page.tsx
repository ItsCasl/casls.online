import { Arrow } from "@/components/arrow";
import { BrandIntro } from "@/components/brand-intro";
import { CaseStudy } from "@/components/case-study";
import { ProductStory } from "@/components/product-story";
import { ScrollMotion } from "@/components/scroll-motion";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/content/site";

export default function HomePage() {
  return (
    <>
      <BrandIntro />
      <a className="skip-link" href="#inhalt">Zum Inhalt</a>
      <div id="anfang" className="opening">
        <SiteHeader />
        <main id="inhalt">
          <ProductStory />
          <CaseStudy />

          <section id="kontakt" className="invitation section-pad" aria-labelledby="invitation-title">
            <p className="eyebrow">07 / {site.invitation.eyebrow}</p>
            <h2 id="invitation-title">{site.invitation.title[0]}<br /><em>{site.invitation.title[1]}</em></h2>
            <div className="invitation-bottom">
              <div className="invitation-copy"><p>{site.invitation.description}</p><p>{site.invitation.technicalNote}</p></div>
              <div><a className="button" href={site.links.contact}>{site.invitation.action}<Arrow /></a><span className="contact-note">{site.invitation.contactNote}</span></div>
            </div>
          </section>
        </main>
        <SiteFooter isHome />
      </div>
      <ScrollMotion />
    </>
  );
}
