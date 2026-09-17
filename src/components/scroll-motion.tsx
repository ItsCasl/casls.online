"use client";

import { useEffect } from "react";

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const phase = (value: number, start: number, end: number) => clamp((value - start) / (end - start));
const ease = (value: number) => value * value * (3 - 2 * value);
const mix = (from: number, to: number, progress: number) => from + (to - from) * progress;
const showcaseDesktopCycles = 2;
const showcaseContentEnd = 0.94;
const showcaseResetWindow = 0.035;

function showcaseCaptureProgress(cycleProgress: number, cycleCount: number) {
  if (cycleCount < 2) return cycleProgress;
  return cycleProgress < showcaseContentEnd ? phase(cycleProgress, 0, showcaseContentEnd) : 1;
}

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
    const motionPreference = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const desktop = window.matchMedia("(min-width: 901px)");
    const mobileCapture = window.matchMedia("(max-width: 760px)");
    let cleanup = () => {};

    function configure() {
      cleanup();

      const story = document.querySelector<HTMLElement>("[data-product-story]");
      const caseStory = document.querySelector<HTMLElement>("[data-case-scroll]");
      const chapters = story ? Array.from(story.querySelectorAll<HTMLElement>("[data-story-chapter]")) : [];
      const caseAnchors = caseStory ? Array.from(caseStory.querySelectorAll<HTMLElement>("[data-case-anchor]")) : [];
      const caseNavigation = caseStory ? Array.from(caseStory.querySelectorAll<HTMLElement>("[data-case-nav]")) : [];
      const productActive = motionPreference.matches && desktop.matches && story !== null && chapters.length > 0;
      const caseActive = motionPreference.matches && caseStory !== null && caseAnchors.length > 0;

      if (!productActive && !caseActive) return;

      const storyElement = story;
      const caseElement = caseStory;
      let frame = 0;

      function updateProductStory() {
        if (!productActive || !storyElement) return;

        const anchor = window.innerHeight * 0.5;
        const chapterRects = chapters.map((chapter) => chapter.getBoundingClientRect());
        const activeIndex = activeChapter(chapterRects, anchor);
        const activeRect = chapterRects[activeIndex];
        const chapterProgress = clamp((anchor - activeRect.top) / activeRect.height);
        const progress = clamp((activeIndex + chapterProgress) / chapters.length);
        const structure = phase(progress, 0.16, 0.38);
        const design = phase(progress, 0.35, 0.59);
        const sharpen = phase(progress, 0.54, 0.78);
        const stage = activeIndex;
        // The final docking belongs to chapter 05 itself. It reaches the
        // stable end state at 75%, leaving the final quarter as a quiet hold.
        const finish = stage < 5 ? 0 : ease(phase(chapterProgress, 0.04, 0.75));
        const vatra2 = stage > 2 ? 1 : stage === 2 ? phase(chapterProgress, 0, 0.3) : 0;
        const vatra3 = stage > 3 ? 1 : stage === 3 ? phase(chapterProgress, 0, 0.34) : 0;
        const vatra4 = stage > 4 ? 1 : stage === 4 ? phase(chapterProgress, 0.05, 0.48) : 0;
        const vatra5 = stage >= 5 ? 1 : 0;
        const developingPosition = mix(0.216, 0.402, phase(chapterProgress, 0.06, 0.48));
        const vatraScroll = stage < 3
          ? 0
          : stage === 3
            ? 0.216 * phase(chapterProgress, 0.08, 0.84)
            : stage === 4
              ? mix(developingPosition, 0, phase(chapterProgress, 0.55, 0.82))
              : 0;

        storyElement.dataset.stage = String(stage);
        storyElement.dataset.vatraStage = stage >= 2 ? String(stage) : "0";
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
        storyElement.style.setProperty("--vatra-scroll", vatraScroll.toFixed(4));
      }

      function updateCasePreview() {
        if (!caseActive || !caseElement) return;

        const rect = caseElement.getBoundingClientRect();
        const distance = Math.max(1, rect.height - window.innerHeight);
        const progress = clamp(-rect.top / distance);
        const cycleCount = desktop.matches ? showcaseDesktopCycles : 1;
        const sequencePosition = progress >= 1 ? cycleCount : progress * cycleCount;
        const cycleProgress = progress >= 1 ? 1 : sequencePosition % 1;
        const sequenceProgress = progress >= 1
          ? 1
          : showcaseCaptureProgress(cycleProgress, cycleCount);
        const cycleIndex = Math.min(cycleCount - 1, Math.floor(sequencePosition));
        const rawResetFade = cycleCount < 2 || progress <= 0 || progress >= 1
          ? 1
          : cycleIndex < cycleCount - 1 && cycleProgress > 1 - showcaseResetWindow
            ? ease(phase(1 - cycleProgress, 0, showcaseResetWindow))
            : cycleIndex > 0 && cycleProgress < showcaseResetWindow
              ? ease(phase(cycleProgress, 0, showcaseResetWindow))
              : 1;
        const resetFade = rawResetFade < 0.01 ? 0 : rawResetFade;
        let activeId = caseAnchors[0].dataset.caseAnchor ?? "start";

        caseAnchors.forEach((anchor) => {
          const configuredProgress = mobileCapture.matches
            ? anchor.dataset.caseProgressMobile
            : anchor.dataset.caseProgressDesktop;
          const anchorProgress = Number(configuredProgress ?? 0);
          if (sequenceProgress + 0.002 >= anchorProgress) activeId = anchor.dataset.caseAnchor ?? activeId;
        });

        caseElement.dataset.caseSection = activeId;
        caseElement.style.setProperty("--case-preview-progress", sequenceProgress.toFixed(4));
        caseElement.style.setProperty("--case-preview-loop-opacity", resetFade.toFixed(4));
        const frameDepth = Math.sin(sequenceProgress * Math.PI);
        caseElement.style.setProperty("--case-frame-depth", frameDepth.toFixed(4));
        caseNavigation.forEach((item) => {
          const isActive = item.dataset.caseNav === activeId;
          item.classList.toggle("is-active", isActive);
          if (isActive) item.setAttribute("aria-current", "true");
          else item.removeAttribute("aria-current");
        });
      }

      function update() {
        frame = 0;
        updateProductStory();
        updateCasePreview();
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

        if (storyElement) {
          storyElement.dataset.stage = "0";
          storyElement.dataset.vatraStage = "0";
          ["--story-progress", "--chapter-progress", "--loose", "--structure", "--design", "--sharpen", "--finish", "--tilt-x", "--tilt-y", "--turn", "--vatra-2", "--vatra-3", "--vatra-4", "--vatra-5", "--vatra-scroll"]
            .forEach((property) => storyElement.style.removeProperty(property));
        }

        if (caseElement) {
          caseElement.dataset.caseSection = "start";
          ["--case-preview-progress", "--case-preview-loop-opacity", "--case-frame-depth"]
            .forEach((property) => caseElement.style.removeProperty(property));
        }
      };
    }

    configure();
    motionPreference.addEventListener("change", configure);
    desktop.addEventListener("change", configure);
    return () => {
      cleanup();
      motionPreference.removeEventListener("change", configure);
      desktop.removeEventListener("change", configure);
    };
  }, []);

  return null;
}
