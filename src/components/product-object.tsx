import type { CSSProperties } from "react";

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
                  <span>CASLS.ONLINE / 01</span>
                  <span className="interface-dots"><i /><i /><i /></span>
                </div>
                <div className="interface-body">
                  <p>Vatra Studio</p>
                  <strong>Geplanter<br /><em>Showcase.</em></strong>
                  <span>Inhalte nach Prüfung und Freigabe</span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      <span className="object-index">CO—01 / FORM IN PROGRESS</span>
    </div>
  );
}

export function StageDiagram({ stage }: { stage: number }) {
  return (
    <div className={`stage-diagram stage-diagram-${stage}`} aria-hidden="true">
      <div>
        {[0, 1, 2, 3, 4].map((layer) => <span key={layer} style={{ "--mini-layer": layer } as CSSProperties} />)}
      </div>
      <small>{String(stage).padStart(2, "0")} / 05</small>
    </div>
  );
}
