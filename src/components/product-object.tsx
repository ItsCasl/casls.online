import type { CSSProperties } from "react";

import { VatraCapture, VatraReveal } from "@/components/vatra-reveal";
import { site } from "@/content/site";
import { vatraReveal } from "@/content/vatra";

const layers = [
  { x: -72, y: 38, rotate: -8, depth: 0 },
  { x: 52, y: -46, rotate: 6, depth: 1 },
  { x: -18, y: -12, rotate: -2, depth: 2 },
  { x: 76, y: 30, rotate: 9, depth: 3 },
  { x: 8, y: -74, rotate: -6, depth: 4 },
] as const;

export function ProductObject({ final = false }: { final?: boolean }) {
  return (
    <div className={`product-object${final ? " product-object-final" : ""}`} aria-hidden="true">
      <span className="object-orbit object-orbit-one" />
      <span className="object-orbit object-orbit-two" />
      <span className="object-fragment fragment-one" />
      <span className="object-fragment fragment-two" />
      <div className="product-stack">
        {layers.map((layer, index) => (
          <div
            className={`product-plane product-plane-${index}`}
            key={index}
            style={{
              "--scatter-x": `${layer.x}px`,
              "--scatter-y": `${layer.y}px`,
              "--scatter-r": `${layer.rotate}deg`,
              "--layer": layer.depth,
            } as CSSProperties}
          >
            <span className="plane-grid" />
            {index === 2 && (
              <div className="product-interface">
                <div className="interface-bar">
                  <span className="interface-brand interface-brand-casls">CASLS.ONLINE / 01</span>
                  <span className="interface-brand interface-brand-vatra">VATRA STUDIO</span>
                  <span className="interface-dots"><i /><i /><i /></span>
                </div>
                <div className="interface-body">
                  <div className="concept-interface">
                    <p>Ausgangspunkt</p>
                    <strong>Zuhören.<br /><em>Dann formen.</em></strong>
                    <span>Material · Gespräch · Kontext</span>
                  </div>
                  <VatraReveal />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      <span className="object-index">
        {site.story.stages.map((stage, index) => (
          <span className={`status-stage-${index}`} key={stage.id}>{stage.objectStatus}</span>
        ))}
      </span>
    </div>
  );
}

export function StageDiagram({ stage }: { stage: number }) {
  const content = site.story.stages[stage];
  const captureProgress = stage >= 2
    ? vatraReveal.storyPositions[stage as keyof typeof vatraReveal.storyPositions]
    : null;

  return (
    <div className={`stage-diagram stage-diagram-${stage}`} aria-hidden="true">
      <div className="stage-diagram-planes">
        {[0, 1, 2, 3, 4].map((layer) => <span key={layer} style={{ "--mini-layer": layer } as CSSProperties} />)}
      </div>
      {captureProgress ? (
        <div className="stage-diagram-vatra"><VatraCapture progress={captureProgress} /></div>
      ) : null}
      <small className="stage-diagram-status">{content.objectStatus}</small>
      <small className="stage-diagram-count">{content.counter}</small>
    </div>
  );
}
