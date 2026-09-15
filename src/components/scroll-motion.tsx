"use client";

import { useEffect } from "react";

// Progressive enhancement: all content and material remain visible without JS.
// No scroll interception, React state, per-frame rendering or animation library.
export function ScrollMotion() {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: no-preference) and (min-width: 901px)");
    let cleanup = () => {};

    function configure() {
      cleanup();
      if (!preference.matches) return;
      const scenes = Array.from(document.querySelectorAll<HTMLElement>("[data-motion]"));
      const visible = new Set<HTMLElement>();
      let frame = 0;

      function update() {
        frame = 0;
        // Batch reads before writes to avoid forced layout between scenes.
        const values = Array.from(visible, (scene) => {
          const rect = scene.getBoundingClientRect();
          const distance = scene.dataset.motion === "shift"
            ? Math.max(1, rect.height - window.innerHeight)
            : rect.height;
          return [scene, Math.min(1, Math.max(0, -rect.top / distance))] as const;
        });
        values.forEach(([scene, progress]) => scene.style.setProperty("--progress", progress.toFixed(4)));
      }
      function schedule() {
        if (!frame) frame = window.requestAnimationFrame(update);
      }
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (isIntersecting) visible.add(target as HTMLElement);
          else visible.delete(target as HTMLElement);
        });
        schedule();
      });
      scenes.forEach((scene) => observer.observe(scene));
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule, { passive: true });
      cleanup = () => {
        observer.disconnect();
        window.cancelAnimationFrame(frame);
        window.removeEventListener("scroll", schedule);
        window.removeEventListener("resize", schedule);
        scenes.forEach((scene) => scene.style.removeProperty("--progress"));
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
