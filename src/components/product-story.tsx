import { Arrow } from "@/components/arrow";
import { ProductObject, StageDiagram } from "@/components/product-object";
import { site } from "@/content/site";

export function ProductStory() {
  return (
    <section className="product-story" data-product-story data-stage="1" data-vatra-stage="0" aria-labelledby="hero-title">
      <div className="story-stage section-pad" aria-hidden="true">
        <div className="story-object"><ProductObject /></div>
        <div className="story-progress">
          <span className="story-stage-status">
            {site.story.stages.map((stage, index) => (
              <span className={`status-stage-${index + 1}`} key={stage.id}>{stage.objectStatus}</span>
            ))}
          </span>
          <span className="progress-line">
            {site.story.stages.map((stage) => <span className="progress-step" key={stage.id}><i /></span>)}
          </span>
          <span className="story-stage-count">
            {site.story.stages.map((stage, index) => (
              <span className={`status-stage-${index + 1}`} key={stage.id}>{stage.counter}</span>
            ))}
          </span>
        </div>
      </div>

      <div className="story-chapters section-pad">
        {site.story.stages.map((stage, index) => (
          <article
            className={`story-chapter story-chapter-${index + 1}`}
            id={stage.id}
            data-story-chapter
            data-stage-index={index + 1}
            key={stage.title}
          >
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
