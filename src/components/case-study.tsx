import type { CSSProperties } from "react";

import { VatraCapture } from "@/components/vatra-reveal";
import { site } from "@/content/site";
import { vatraReveal } from "@/content/vatra";

type AnchorStyle = CSSProperties & {
  "--case-anchor-position-desktop": string;
  "--case-anchor-position-mobile": string;
};

const desktopAnchorFactor = ((520 - 100) / 520) * 0.94 / 2 * 100;
const mobileAnchorFactor = ((360 - 100) / 360) * 100;

export function CasePreview({ interactiveNavigation = false }: { interactiveNavigation?: boolean }) {
  return (
    <div className="case-preview">
      <div className="case-window">
        <div className="case-window-bar">
          <a
            aria-label="Aktuellen Vatra-Auftritt auf vatrastudio.de öffnen"
            href={vatraReveal.source.url}
            rel="noreferrer noopener"
            target="_blank"
          >
            vatrastudio.de ↗
          </a>
          <span>VATRA STUDIO</span>
        </div>
        <div className="case-window-body">
          <VatraCapture expanded />
        </div>
      </div>
      <div className="case-preview-label"><span className="status-dot" />{site.showcase.mediaLabel}</div>
      <nav className="case-preview-nav" aria-label="Bereiche der Vatra-Vorschau">
        {vatraReveal.previewSections.map((section) => (
          interactiveNavigation ? (
            <a data-case-nav={section.id} href={`#vatra-preview-${section.id}`} key={section.id}>{section.label}</a>
          ) : (
            <span key={section.id}>{section.label}</span>
          )
        ))}
      </nav>
    </div>
  );
}

export function CaseStudy() {
  const content = site.showcase;

  return (
    <section className="showcase section-pad" id="arbeit" aria-labelledby="showcase-title">
      <div className="chapter-heading">
        <p className="eyebrow">06 / {content.eyebrow}</p>
      </div>
      <div className="case-heading">
        <h2 id="showcase-title">{content.heading}</h2>
      </div>
      <div className="case-scroll-story" data-case-scroll data-case-section="start">
        {vatraReveal.previewSections.map((section) => (
          <span
            aria-hidden="true"
            className="case-scroll-anchor"
            data-case-anchor={section.id}
            data-case-progress-desktop={section.desktopProgress}
            data-case-progress-mobile={section.mobileProgress}
            id={`vatra-preview-${section.id}`}
            key={section.id}
            style={{
              "--case-anchor-position-desktop": `calc(${section.desktopProgress * desktopAnchorFactor}% + 4svh + 24px)`,
              "--case-anchor-position-mobile": `calc(${section.mobileProgress * mobileAnchorFactor}% + 4svh + 24px)`,
            } as AnchorStyle}
          />
        ))}
        <div className="case-preview-pin"><CasePreview interactiveNavigation /></div>
      </div>
      <div className="case-caption">
        <p>{content.description}</p>
      </div>
    </section>
  );
}
