import { Arrow } from "@/components/arrow";
import { VatraPagePreview } from "@/components/vatra-reveal";
import { site } from "@/content/site";

export function CasePreview() {
  return (
    <div className="case-preview">
      <div className="case-window" aria-hidden="true">
        <div className="case-window-bar">
          <span>CASLS.ONLINE / 01</span>
          <span>VATRA STUDIO</span>
        </div>
        <div className="case-window-body">
          <VatraPagePreview expanded />
        </div>
      </div>
      <div className="case-preview-label"><span className="status-dot" />{site.showcase.mediaLabel}</div>
      <div className="case-preview-progress" aria-hidden="true"><i /><span>START</span><span>MODELLE</span><span>ENTSTEHUNG</span><span>ABSCHLUSS</span></div>
    </div>
  );
}

export function CaseStudy() {
  const content = site.showcase;
  return (
    <section className="showcase section-pad" id="arbeit" aria-labelledby="showcase-title">
      <div className="chapter-heading">
        <p className="eyebrow">05 / {content.eyebrow}</p>
      </div>
      <div className="case-heading">
        <h2 id="showcase-title">{content.name}<span className="case-title-mark" aria-hidden="true">*</span></h2>
        <p>{content.title[0]}<br /><em>{content.title[1]}</em></p>
      </div>
      <div className="case-scroll-story" data-case-scroll>
        <div className="case-preview-pin"><CasePreview /></div>
      </div>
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
