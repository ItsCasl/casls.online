import type { CSSProperties } from "react";

export function LightSheets({ exploded = false }: { exploded?: boolean }) {
  return (
    <div className={exploded ? "material material-exploded" : "material"} aria-hidden="true">
      <div className="material-orbit" />
      <div className="sheet-stack">
        {[0, 1, 2, 3, 4].map((layer) => (
          <div key={layer} className={"light-sheet layer-" + layer} style={{ "--layer": layer } as CSSProperties}>
            <span className="sheet-outline" />
          </div>
        ))}
      </div>
      <span className="material-cross cross-one">+</span>
      <span className="material-cross cross-two">+</span>
      <span className="material-caption">CO—01 / LAYERS OF THINKING</span>
    </div>
  );
}
