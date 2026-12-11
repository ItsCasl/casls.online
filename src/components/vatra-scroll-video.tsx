"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

import { vatraReveal } from "@/content/vatra";

export function VatraScrollVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    const story = video?.closest<HTMLElement>("[data-product-story]");

    if (!video || !story) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const minimumSeekDelta = 0.08;
    const maximumSeekStep = 0.18;
    let frame = 0;
    const updateFrame = () => {
      frame = 0;
      if (reducedMotion.matches || video.seeking) return;

      const progress = Number.parseFloat(
        getComputedStyle(story).getPropertyValue("--vatra-video-progress"),
      );

      if (!Number.isFinite(progress) || !Number.isFinite(video.duration)) return;

      const target = Math.min(video.duration, Math.max(0, progress * video.duration));
      const delta = target - video.currentTime;
      if (Math.abs(delta) < minimumSeekDelta) return;

      video.currentTime += Math.sign(delta) * Math.min(Math.abs(delta), maximumSeekStep);
    };
    const scheduleFrame = () => {
      if (!frame) frame = requestAnimationFrame(updateFrame);
    };
    const observer = new MutationObserver(scheduleFrame);
    observer.observe(story, { attributes: true, attributeFilter: ["style"] });
    video.addEventListener("loadedmetadata", scheduleFrame);
    video.addEventListener("seeked", scheduleFrame);
    reducedMotion.addEventListener("change", scheduleFrame);
    scheduleFrame();

    return () => {
      observer.disconnect();
      video.removeEventListener("loadedmetadata", scheduleFrame);
      video.removeEventListener("seeked", scheduleFrame);
      reducedMotion.removeEventListener("change", scheduleFrame);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="vatra-video-view" aria-hidden="true">
      <Image
        alt=""
        className="vatra-video-fallback"
        decoding="async"
        fill
        sizes="(max-width: 900px) 35vw, 18vw"
        src={vatraReveal.preview.src}
      />
      <video
        className="vatra-preview-video"
        muted
        playsInline
        poster={vatraReveal.preview.src}
        preload="metadata"
        ref={videoRef}
        tabIndex={-1}
        onError={(event) => {
          event.currentTarget.hidden = true;
        }}
      >
        <source src={vatraReveal.scrollVideo.src} type={vatraReveal.scrollVideo.type} />
      </video>
    </div>
  );
}
