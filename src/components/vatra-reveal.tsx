import type { CSSProperties } from "react";

import { vatraReveal } from "@/content/vatra";

type CaptureStyle = CSSProperties & {
  "--capture-progress-desktop"?: number;
  "--capture-progress-mobile"?: number;
};

type VatraCaptureProps = {
  expanded?: boolean;
  progress?: { desktop: number; mobile: number };
};

export function VatraCapture({ expanded = false, progress }: VatraCaptureProps) {
  const { desktop, mobile } = vatraReveal.captures;
  const style: CaptureStyle | undefined = progress
    ? {
        "--capture-progress-desktop": progress.desktop,
        "--capture-progress-mobile": progress.mobile,
      }
    : undefined;

  return (
    <div
      className={`vatra-current-capture${expanded ? " vatra-current-capture-expanded" : ""}`}
      data-static-progress={progress ? "true" : undefined}
      style={style}
    >
      <div className="vatra-capture-offset">
        <picture>
          <source media="(max-width: 760px)" srcSet={mobile.src} />
          <img
            alt=""
            decoding="async"
            height={desktop.height}
            loading={expanded ? "lazy" : "eager"}
            src={desktop.src}
            width={desktop.width}
          />
        </picture>
      </div>
    </div>
  );
}

export function VatraReveal() {
  return (
    <div className="vatra-reveal">
      <VatraCapture />
      <span className="vatra-source-mark">AKTUELLER VATRA-AUFTRITT</span>
      <ol className="vatra-reveal-rail">
        {vatraReveal.stages.map((stage) => (
          <li className={`vatra-rail-${stage.number}`} key={stage.id}>
            <span>{stage.number}</span><i />
          </li>
        ))}
      </ol>
    </div>
  );
}
