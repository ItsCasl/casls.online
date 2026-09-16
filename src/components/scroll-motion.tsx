"use client";

import { useEffect } from "react";

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const phase = (value: number, start: number, end: number) => clamp((value - start) / (end - start));
const mix = (from: number, to: number, progress: number) => from + (to - from) * progress;

function activeChapter(rects: DOMRect[], anchor: number) {
  const visibleIndex = rects.findIndex((rect) => rect.top <= anchor && rect.bottom > anchor);

  if (visibleIndex >= 0) return visibleIndex;

  return rects.reduce((closest, rect, index) => {
    const center = rect.top + rect.height / 2;
    const closestCenter = rects[closest].top + rects[closest].height / 2;
    return Math.abs(center - anchor) < Math.abs(closestCenter - anchor) ? index : closest;
  }, 0);
}

// Progressive enhancement only: native page scroll drives CSS transforms and
// opacity. The complete reading order remains available without JavaScript.
export function ScrollMotion() {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: no-preference) and (min-width: 901px)");
    let cleanup = () => {};

    function configure() {
      cleanup();
      if (!preference.matches) return;

      const story = document.querySelector<HTMLElement>("[data-product-story]");
      const method = document.querySelector<HTMLElement>("[data-method-story]");
      const caseStory = document.querySelector<HTMLElement>("[data-case-scroll]");
      const chapters = story ? Array.from(story.querySelectorAll<HTMLElement>("[data-story-chapter]")) : [];
      const methodSteps = method ? Array.from(method.querySelectorAll<HTMLElement>("[data-method-step]")) : [];

      if (!story || chapters.length === 0 || !method || methodSteps.length === 0 || !caseStory) return;
      const storyElement: HTMLElement = story;
      const methodElement: HTMLElement = method;
      const caseElement: HTMLElement = caseStory;

      let frame = 0;

      function updateProductStory() {
        const anchor = window.innerHeight * 0.5;
        const chapterRects = chapters.map((chapter) => chapter.getBoundingClientRect());
        const activeIndex = activeChapter(chapterRects, anchor);
        const activeRect = chapterRects[activeIndex];
        const chapterProgress = clamp((anchor - activeRect.top) / activeRect.height);
        const progress = clamp((activeIndex + chapterProgress) / chapters.length);
        const structure = phase(progress, 0.14, 0.38);
        const design = phase(progress, 0.34, 0.58);
        const sharpen = phase(progress, 0.54, 0.78);
        const finish = phase(progress, 0.76, 0.98);
        const stage = activeIndex + 1;
        const vatra2 = stage > 2 ? 1 : stage === 2 ? phase(chapterProgress, 0, 0.28) : 0;
        const vatra3 = stage > 3 ? 1 : stage === 3 ? phase(chapterProgress, 0, 0.34) : 0;
        const vatra4 = stage > 4 ? 1 : stage === 4 ? phase(chapterProgress, 0, 0.42) : 0;
        const vatra5 = stage === 5 ? phase(chapterProgress, 0.06, 0.58) : 0;

        storyElement.dataset.stage = String(stage);
        storyElement.dataset.vatraStage = stage === 1 ? "0" : String(stage);
        storyElement.style.setProperty("--story-progress", progress.toFixed(4));
        storyElement.style.setProperty("--chapter-progress", chapterProgress.toFixed(4));
        storyElement.style.setProperty("--loose", (1 - structure).toFixed(4));
        storyElement.style.setProperty("--structure", structure.toFixed(4));
        storyElement.style.setProperty("--design", design.toFixed(4));
        storyElement.style.setProperty("--sharpen", sharpen.toFixed(4));
        storyElement.style.setProperty("--finish", finish.toFixed(4));
        storyElement.style.setProperty("--tilt-x", `${mix(56, 0, finish).toFixed(2)}deg`);
        storyElement.style.setProperty("--tilt-y", `${mix(-22, 0, finish).toFixed(2)}deg`);
        storyElement.style.setProperty("--turn", `${mix(43, 0, finish).toFixed(2)}deg`);
        storyElement.style.setProperty("--vatra-2", vatra2.toFixed(4));
        storyElement.style.setProperty("--vatra-3", vatra3.toFixed(4));
        storyElement.style.setProperty("--vatra-4", vatra4.toFixed(4));
        storyElement.style.setProperty("--vatra-5", vatra5.toFixed(4));
        storyElement.style.setProperty("--vatra-scroll", phase(chapterProgress, 0.12, 0.94).toFixed(4));
      }

      function updateCasePreview() {
        const rect = caseElement.getBoundingClientRect();
        const distance = Math.max(1, rect.height - window.innerHeight);
        caseElement.style.setProperty("--case-preview-progress", clamp(-rect.top / distance).toFixed(4));
      }

      function updateCollaboration() {
        const anchor = window.innerHeight * 0.52;
        const stepRects = methodSteps.map((step) => step.getBoundingClientRect());
        const activeIndex = activeChapter(stepRects, anchor);
        const activeRect = stepRects[activeIndex];
        const localProgress = clamp((anchor - activeRect.top) / activeRect.height);
        const progress = clamp((activeIndex + localProgress) / methodSteps.length);

        methodElement.dataset.collaborationStage = String(activeIndex + 1);
        methodElement.style.setProperty("--collaboration-progress", progress.toFixed(4));
        methodElement.style.setProperty("--collaboration-meet", phase(progress, 0.04, 0.54).toFixed(4));
        methodElement.style.setProperty("--collaboration-align", phase(progress, 0.28, 0.76).toFixed(4));
        methodElement.style.setProperty("--collaboration-resolve", phase(progress, 0.62, 0.96).toFixed(4));
      }

      function update() {
        frame = 0;
        updateProductStory();
        updateCasePreview();
        updateCollaboration();
      }

      function schedule() {
        if (!frame) frame = window.requestAnimationFrame(update);
      }

      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule, { passive: true });
      update();

      cleanup = () => {
        window.cancelAnimationFrame(frame);
        window.removeEventListener("scroll", schedule);
        window.removeEventListener("resize", schedule);
        storyElement.dataset.stage = "1";
        storyElement.dataset.vatraStage = "0";
        methodElement.dataset.collaborationStage = "1";
        ["--story-progress", "--chapter-progress", "--loose", "--structure", "--design", "--sharpen", "--finish", "--tilt-x", "--tilt-y", "--turn", "--vatra-2", "--vatra-3", "--vatra-4", "--vatra-5", "--vatra-scroll"]
          .forEach((property) => storyElement.style.removeProperty(property));
        ["--collaboration-progress", "--collaboration-meet", "--collaboration-align", "--collaboration-resolve"]
          .forEach((property) => methodElement.style.removeProperty(property));
        caseElement.style.removeProperty("--case-preview-progress");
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
