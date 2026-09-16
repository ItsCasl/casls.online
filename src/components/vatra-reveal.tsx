import Image from "next/image";

import { vatraReveal } from "@/content/vatra";

export function VatraHomepageSlot({ expanded = false }: { expanded?: boolean }) {
  const screenshot = vatraReveal.assets.homepageScreenshot;

  return (
    <div className={`vatra-homepage-slot${expanded ? " vatra-homepage-slot-expanded" : ""}`}>
      {screenshot ? (
        <div className="vatra-page-strip">
          <Image
            src={screenshot.src}
            alt={screenshot.alt}
            width={screenshot.width}
            height={screenshot.height}
            sizes={expanded ? "80vw" : "42vw"}
          />
        </div>
      ) : (
        <>
          <Image
            className="vatra-slot-tree"
            src={vatraReveal.assets.tree.src}
            alt=""
            fill
            sizes={expanded ? "80vw" : "42vw"}
          />
          <div className="vatra-slot-scrim" />
          <div className="vatra-slot-copy">
            <span>05 / MEDIA SLOT</span>
            <strong>Vatra Studio</strong>
            <p>{vatraReveal.homepageSlot.note}</p>
            <small>{vatraReveal.homepageSlot.recommendedWidth} × {vatraReveal.homepageSlot.recommendedMinHeight}+ · {vatraReveal.homepageSlot.preferredFormat}</small>
          </div>
        </>
      )}
    </div>
  );
}

export function VatraReveal() {
  const { assets, stages } = vatraReveal;

  return (
    <div className="vatra-reveal">
      <div className="vatra-reveal-layer vatra-reveal-palette">
        <Image src={assets.palette.src} alt="" fill sizes="42vw" />
        <span>01 / VATRA COLOR SOURCE</span>
      </div>
      <div className="vatra-reveal-layer vatra-reveal-tree">
        <Image src={assets.tree.src} alt="" fill sizes="42vw" />
        <span>02 / TREE SOURCE</span>
      </div>
      <div className="vatra-reveal-layer vatra-reveal-navigation">
        <Image src={assets.navigationReference.src} alt="" fill sizes="42vw" />
        <span>03 / SOURCE CAPTURE · NAVIGATION</span>
      </div>
      <div className="vatra-reveal-layer vatra-reveal-interaction">
        <div className="vatra-placeholder-panel">
          <span>04 / INTERACTION SLOT</span>
          <strong>Aufnahme ausstehend</strong>
          <p>Platz für einen freigegebenen charakteristischen Zustand.</p>
        </div>
      </div>
      <div className="vatra-reveal-layer vatra-reveal-homepage">
        <VatraHomepageSlot />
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
