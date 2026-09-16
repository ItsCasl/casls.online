import Image from "next/image";

import { vatraReveal } from "@/content/vatra";

export function VatraPagePreview({ expanded = false }: { expanded?: boolean }) {
  const { assets, page } = vatraReveal;
  const modelAssets = [assets.classic, assets.midnight, assets.redVelvet];

  return (
    <div className={`vatra-page-preview${expanded ? " vatra-page-preview-expanded" : ""}`}>
      <div className="vatra-page-canvas">
        <header className="vatra-page-header">
          <strong>{page.brand}</strong>
          <div>{page.navigation.map((item) => <span key={item}>{item}</span>)}</div>
          <i>DE</i>
        </header>

        <section className="vatra-page-hero">
          <div className="vatra-page-hero-copy">
            <span>Vatra Studio</span>
            <h3>{page.heroTitle}</h3>
            <p>{page.heroText}</p>
            <i>Modelle ansehen</i>
          </div>
          <div className="vatra-page-hero-media">
            <Image src={assets.redVelvet.src} alt="" fill sizes={expanded ? "42vw" : "24vw"} />
            <Image src={assets.midnightDetail.src} alt="" fill sizes={expanded ? "22vw" : "12vw"} />
          </div>
        </section>

        <section className="vatra-page-models">
          <span>Modelle</span>
          <h3>{page.modelTitle}</h3>
          <div>
            {page.models.map((model, index) => (
              <article key={model}>
                <div><Image src={modelAssets[index].src} alt="" fill sizes={expanded ? "24vw" : "14vw"} /></div>
                <strong>{model}</strong>
                <small>Modellrichtung</small>
              </article>
            ))}
          </div>
        </section>

        <section className="vatra-page-process">
          <Image src={assets.tree.src} alt="" fill sizes={expanded ? "78vw" : "42vw"} />
          <div>
            <span>{page.processEyebrow}</span>
            <h3>{page.processTitle}</h3>
            <ol>{page.processSteps.map((step, index) => <li key={step}><i>0{index + 1}</i>{step}</li>)}</ol>
          </div>
        </section>

        <section className="vatra-page-closing">
          <span>{page.ctaEyebrow}</span>
          <h3>{page.ctaTitle}</h3>
          <p>{page.sourceNote}</p>
        </section>
      </div>
    </div>
  );
}

export function VatraReveal() {
  const { assets, stages } = vatraReveal;

  return (
    <div className="vatra-reveal">
      <div className="vatra-reveal-layer vatra-reveal-atmosphere">
        <Image src={assets.tree.src} alt="" fill sizes="42vw" />
        <span>02 / VATRA MATERIAL</span>
      </div>
      <div className="vatra-reveal-layer vatra-reveal-navigation">
        <Image src={assets.navigationReference.src} alt="" fill sizes="42vw" />
        <span>03 / VATRA SURFACE</span>
      </div>
      <div className="vatra-reveal-layer vatra-reveal-page">
        <VatraPagePreview />
        <span>04–05 / VATRA HOMEPAGE</span>
      </div>
      <ol className="vatra-reveal-rail">
        {stages.map((stage) => (
          <li className={`vatra-rail-${stage.number}`} key={stage.id}>
            <span>{stage.number}</span><i />
          </li>
        ))}
      </ol>
    </div>
  );
}
