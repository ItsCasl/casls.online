import { Arrow } from "@/components/arrow";
import { ProductObject, StageDiagram } from "@/components/product-object";
import { site } from "@/content/site";

export function ProductStory() {
  return (
    <section className="product-story" data-product-story aria-labelledby="hero-title">
      <div className="story-stage section-pad" aria-hidden="true">
        <div className="story-object"><ProductObject /></div>
        <div className="story-progress">
          <span>{site.story.label}</span>
          <span className="progress-line"><i /></span>
          <span>01 — 05</span>
        </div>
      </div>

      <div className="story-chapters section-pad">
        {site.story.stages.map((stage, index) => (
          <article className={`story-chapter story-chapter-${index + 1}`} key={stage.title}>
            <div className="story-copy">
              <p className="eyebrow"><span>{stage.number}</span> / {stage.kicker}</p>
              {index === 0 ? (
                <>
                  <h1 id="hero-title">{site.hero.title}</h1>
                  <p className="hero-description">{site.hero.description}</p>
                  <a className="button button-light hero-contact" href={site.links.contact}>{site.hero.action}<Arrow /></a>
                </>
              ) : (
                <>
                  <h2>{stage.title}</h2>
                  <p>{stage.text}</p>
                </>
              )}
              <StageDiagram stage={index + 1} />
            </div>
          </article>
        ))}
      </div>

      <a className="story-scroll-cue" href="#arbeit">
        <span>{site.hero.scroll}</span><span className="round-arrow"><Arrow down /></span>
      </a>
    </section>
  );
}
