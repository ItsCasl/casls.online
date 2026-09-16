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

      let frame = 0;
      let active = true;

      function update() {
        frame = 0;
        if (!active) return;

        const rect = story.getBoundingClientRect();
        const distance = Math.max(1, rect.height - window.innerHeight);
        const progress = clamp(-rect.top / distance);
        const structure = phase(progress, 0.14, 0.38);
        const design = phase(progress, 0.34, 0.58);
        const sharpen = phase(progress, 0.54, 0.78);
        const finish = phase(progress, 0.76, 0.98);
        const stage = Math.min(5, Math.floor(progress * 5) + 1);

        story.dataset.stage = String(stage);
        story.style.setProperty("--story-progress", progress.toFixed(4));
        story.style.setProperty("--loose", (1 - structure).toFixed(4));
        story.style.setProperty("--structure", structure.toFixed(4));
        story.style.setProperty("--design", design.toFixed(4));
        story.style.setProperty("--sharpen", sharpen.toFixed(4));
        story.style.setProperty("--finish", finish.toFixed(4));
        story.style.setProperty("--tilt-x", `${mix(56, 0, finish).toFixed(2)}deg`);
        story.style.setProperty("--tilt-y", `${mix(-22, 0, finish).toFixed(2)}deg`);
        story.style.setProperty("--turn", `${mix(43, 0, finish).toFixed(2)}deg`);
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
        story.removeAttribute("data-stage");
        ["--story-progress", "--loose", "--structure", "--design", "--sharpen", "--finish", "--tilt-x", "--tilt-y", "--turn"]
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
