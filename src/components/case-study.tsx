import Image from "next/image";
import { site } from "@/content/site";
import { vatraReveal } from "@/content/vatra";

export function CasePreview() {
  return (
    <a
      aria-label="Vatra Studio in einem neuen Tab öffnen"
      className="case-preview"
      href={vatraReveal.source.url}
      rel="noreferrer noopener"
      target="_blank"
    >
      <div className="case-window">
        <div className="case-window-bar">
          <span className="case-window-url">vatrastudio.de ↗</span>
          <span>VATRA STUDIO</span>
        </div>
        <div className="case-window-body">
          <Image
            alt="Vatra Studio – aktuelle Startansicht"
            className="case-screenshot"
            height={vatraReveal.preview.height}
            priority
            sizes="(max-width: 760px) 86vw, 70vw"
            src={vatraReveal.preview.src}
            width={vatraReveal.preview.width}
          />
        </div>
      </div>
      <div className="case-preview-label"><span className="status-dot" />{site.showcase.mediaLabel}</div>
    </a>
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
      <CasePreview />
      <div className="case-caption">
        <p className="case-caption-sale">{content.saleNote}</p>
        <p>{content.description}</p>
      </div>
    </section>
  );
}
