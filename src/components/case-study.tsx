import { Arrow } from "@/components/arrow";
import { site } from "@/content/site";

export function CasePreview() {
  return (
    <div className="case-preview">
      <div className="case-art" aria-hidden="true">
        <span className="case-line case-line-one" />
        <span className="case-line case-line-two" />
        <span className="case-line case-line-three" />
        <span className="case-art-word">Einblick.</span>
        <span className="case-art-index">[ 01 — IN PREPARATION ]</span>
      </div>
      <div className="case-preview-label"><span className="status-dot" />{site.showcase.mediaLabel}</div>
      <span className="case-preview-note">{site.showcase.mediaNote}</span>
    </div>
  );
}

export function CaseStudy() {
  const content = site.showcase;
  return (
    <section className="showcase section-pad" id="arbeit" aria-labelledby="showcase-title">
      <div className="chapter-heading">
        <p className="eyebrow">{content.eyebrow}</p>
        <span className="small-label">{content.status}</span>
      </div>
      <div className="case-heading">
        <h2 id="showcase-title">{content.name}<span className="case-title-mark" aria-hidden="true">*</span></h2>
        <p>{content.title[0]}<br /><em>{content.title[1]}</em></p>
      </div>
      <CasePreview />
      <div className="case-caption">
        <p>{content.description}</p>
        <p className="case-disclaimer"><span aria-hidden="true">* </span>{content.disclaimer}</p>
      </div>
      <details className="case-details">
        <summary>{content.detailLabel}<Arrow down /></summary>
        <dl>
          {content.fields.map((field) => (
            <div key={field.name}><dt>{field.name}</dt><dd>{field.text}</dd></div>
          ))}
        </dl>
      </details>
    </section>
  );
}
