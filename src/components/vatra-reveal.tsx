import type { CSSProperties } from "react";

import { vatraReveal } from "@/content/vatra";
import { VatraScrollVideo } from "@/components/vatra-scroll-video";

type CaptureStyle = CSSProperties & {
  "--capture-progress-desktop"?: number;
  "--capture-progress-mobile"?: number;
};

type VatraCaptureProps = {
  progress?: { desktop: number; mobile: number };
};

export function VatraCapture({ progress }: VatraCaptureProps) {
  const { desktop, mobile } = vatraReveal.captures;
  const style: CaptureStyle | undefined = progress
    ? {
        "--capture-progress-desktop": progress.desktop,
        "--capture-progress-mobile": progress.mobile,
      }
    : undefined;

  return (
    <div
      className="vatra-current-capture"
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
      <VatraScrollVideo />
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
