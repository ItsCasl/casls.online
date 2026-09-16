"use client";

import { useEffect } from "react";

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const phase = (value: number, start: number, end: number) => clamp((value - start) / (end - start));
const mix = (from: number, to: number, progress: number) => from + (to - from) * progress;

// Progressive enhancement only: the native scroll position drives a handful
// of CSS variables. Content remains complete without JavaScript.
export function ScrollMotion() {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: no-preference) and (min-width: 901px)");
    let cleanup = () => {};

    function configure() {
      cleanup();
      if (!preference.matches) return;

      const storyNode = document.querySelector<HTMLElement>("[data-product-story]");
      if (!storyNode) return;
      const story: HTMLElement = storyNode;
      const chapters = Array.from(story.querySelectorAll<HTMLElement>("[data-story-chapter]"));
      if (chapters.length === 0) return;

      let frame = 0;
      let active = true;

      function update() {
        frame = 0;
        if (!active) return;

        const anchor = window.innerHeight * 0.5;
        const chapterRects = chapters.map((chapter) => chapter.getBoundingClientRect());
        let activeIndex = chapterRects.findIndex((rect) => rect.top <= anchor && rect.bottom > anchor);

        if (activeIndex < 0) {
          activeIndex = chapterRects.reduce((closest, rect, index) => {
            const center = rect.top + rect.height / 2;
            const closestCenter = chapterRects[closest].top + chapterRects[closest].height / 2;
            return Math.abs(center - anchor) < Math.abs(closestCenter - anchor) ? index : closest;
          }, 0);
        }

        const activeRect = chapterRects[activeIndex];
        const chapterProgress = clamp((anchor - activeRect.top) / activeRect.height);
        const progress = clamp((activeIndex + chapterProgress) / chapters.length);
        const structure = phase(progress, 0.14, 0.38);
        const design = phase(progress, 0.34, 0.58);
        const sharpen = phase(progress, 0.54, 0.78);
        const finish = phase(progress, 0.76, 0.98);
        const stage = activeIndex + 1;
        const vatraDistance = Math.max(1, activeRect.height - window.innerHeight);
        const vatraProgress = stage === 5 ? clamp(-activeRect.top / vatraDistance) : 0;
        const vatraStage = stage === 5 ? Math.min(5, Math.floor(vatraProgress * 5) + 1) : 0;

        story.dataset.stage = String(stage);
        story.dataset.vatraStage = String(vatraStage);
        story.style.setProperty("--story-progress", progress.toFixed(4));
        story.style.setProperty("--chapter-progress", chapterProgress.toFixed(4));
        story.style.setProperty("--loose", (1 - structure).toFixed(4));
        story.style.setProperty("--structure", structure.toFixed(4));
        story.style.setProperty("--design", design.toFixed(4));
        story.style.setProperty("--sharpen", sharpen.toFixed(4));
        story.style.setProperty("--finish", finish.toFixed(4));
        story.style.setProperty("--tilt-x", `${mix(56, 0, finish).toFixed(2)}deg`);
        story.style.setProperty("--tilt-y", `${mix(-22, 0, finish).toFixed(2)}deg`);
        story.style.setProperty("--turn", `${mix(43, 0, finish).toFixed(2)}deg`);
        story.style.setProperty("--vatra-1", phase(vatraProgress, 0, 0.14).toFixed(4));
        story.style.setProperty("--vatra-2", phase(vatraProgress, 0.12, 0.32).toFixed(4));
        story.style.setProperty("--vatra-3", phase(vatraProgress, 0.3, 0.5).toFixed(4));
        story.style.setProperty("--vatra-4", phase(vatraProgress, 0.48, 0.7).toFixed(4));
        story.style.setProperty("--vatra-5", phase(vatraProgress, 0.68, 0.92).toFixed(4));
        story.style.setProperty("--vatra-scroll", phase(vatraProgress, 0.72, 1).toFixed(4));
      }

      function schedule() {
        if (!frame) frame = window.requestAnimationFrame(update);
      }

      const observer = new IntersectionObserver(([entry]) => {
        active = entry.isIntersecting;
        if (active) schedule();
      }, { rootMargin: "25% 0px" });

      observer.observe(story);
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule, { passive: true });
      update();

      cleanup = () => {
        observer.disconnect();
        window.cancelAnimationFrame(frame);
        window.removeEventListener("scroll", schedule);
        window.removeEventListener("resize", schedule);
        story.dataset.stage = "1";
        story.dataset.vatraStage = "0";
        ["--story-progress", "--chapter-progress", "--loose", "--structure", "--design", "--sharpen", "--finish", "--tilt-x", "--tilt-y", "--turn", "--vatra-1", "--vatra-2", "--vatra-3", "--vatra-4", "--vatra-5", "--vatra-scroll"]
          .forEach((property) => story.style.removeProperty(property));
      };
    }

    configure();
    preference.addEventListener("change", configure);
    return () => {
      cleanup();
      preference.removeEventListener("change", configure);
    };
  }, []);

  return null;
}
