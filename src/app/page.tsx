import { Arrow } from "@/components/arrow";
import { CaseStudy } from "@/components/case-study";
import { LightSheets } from "@/components/light-sheets";
import { ScrollMotion } from "@/components/scroll-motion";
import { SiteHeader, Wordmark } from "@/components/site-header";
import { site } from "@/content/site";

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#inhalt">Zum Inhalt</a>
      <div id="anfang" className="opening">
        <SiteHeader />
        <main id="inhalt">
          <section className="hero section-pad" aria-labelledby="hero-title" data-motion="hero">
            <p className="eyebrow hero-eyebrow"><span className="tiny-square" />{site.hero.eyebrow}</p>
            <div className="hero-copy">
              <h1 id="hero-title">{site.hero.title[0]}<br />{site.hero.title[1]}<br /><em>{site.hero.title[2]}</em></h1>
              <p className="hero-description">{site.hero.description}</p>
              <a className="text-link" href="#haltung">{site.hero.action}<Arrow down /></a>
            </div>
            <div className="hero-art"><LightSheets /></div>
            <span className="hero-art-label small-label">{site.hero.artworkLabel}</span>
            <div className="hero-baseline">
              <span className="small-label">{site.hero.discipline}</span>
              <a href="#haltung" className="scroll-cue"><span>{site.hero.scroll}</span><span className="round-arrow"><Arrow down /></span></a>
              <span className="small-label hero-number">01 — 05</span>
            </div>
          </section>

          <section id="haltung" className="shift section-pad" aria-labelledby="shift-title" data-motion="shift">
            <div className="shift-intro">
              <p className="eyebrow">{site.shift.eyebrow}</p>
              <h2 id="shift-title">{site.shift.title[0]}<br /><em>{site.shift.title[1]}</em></h2>
            </div>
            <div className="shift-body">
              <div className="shift-visual"><LightSheets exploded /><p>{site.shift.description}</p></div>
              <ol className="ingredients">
                {site.shift.parts.map((part, index) => (
                  <li key={part.name}><span className="small-label">0{index + 1}</span><div><h3>{part.name}</h3><p>{part.text}</p></div></li>
                ))}
              </ol>
            </div>
          </section>

          <CaseStudy />

          <section id="methode" className="method section-pad" aria-labelledby="method-title">
            <div className="method-intro">
              <p className="eyebrow">{site.method.eyebrow}</p>
              <h2 id="method-title">{site.method.title[0]}<br /><em>{site.method.title[1]}</em></h2>
              <p className="method-description">{site.method.description}</p>
              <span className="method-glyph" aria-hidden="true"><Arrow down /></span>
            </div>
            <ol className="method-steps">
              {site.method.steps.map((step, index) => (
                <li key={step.title}>
                  <span className="step-number" aria-hidden="true">0{index + 1}</span>
                  <div><p className="eyebrow">{step.label}</p><h3>{step.title}</h3><p>{step.text}</p></div>
                </li>
              ))}
            </ol>
          </section>

          <section id="kontakt" className="invitation section-pad" aria-labelledby="invitation-title">
            <p className="eyebrow">{site.invitation.eyebrow}</p>
            <h2 id="invitation-title">{site.invitation.title[0]}<br /><em>{site.invitation.title[1]}</em></h2>
            <div className="invitation-bottom">
              <p>{site.invitation.description}</p>
              <div><a className="button" href={site.links.contact}>{site.invitation.action}<Arrow /></a><span className="contact-note">{site.invitation.contactNote}</span></div>
            </div>
          </section>
        </main>
        <footer className="site-footer section-pad">
          <div className="footer-brand"><a href="#anfang" aria-label={site.footer.backToTop}><Wordmark /></a><p>{site.footer.signature}</p></div>
          <a className="text-link" href={site.links.dataAndStrategy}>{site.footer.connection}<span>casls.de</span><Arrow /></a>
          <a className="back-top" href="#anfang" aria-label={site.footer.backToTop}><Arrow /></a>
        </footer>
      </div>
      <ScrollMotion />
    </>
  );
}
