"use client";

import Image from "next/image";
import { useEffect } from "react";

const introImage = "/casls-logo.png";

export function BrandIntro() {
  useEffect(() => {
    const root = document.documentElement;
    const desktop = window.matchMedia("(min-width: 861px)");
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");

    if (!desktop.matches || !motion.matches) {
      root.removeAttribute("data-brand-intro");
      return;
    }

    // The beforeInteractive gate prevents a first-paint flash. Recover here if
    // that inline script did not run, rather than silently skipping the intro.
    root.dataset.brandIntro = "pending";

    const opening = document.querySelector<HTMLElement>(".opening");
    const overlay = document.querySelector<HTMLElement>("[data-brand-intro-overlay]");
    const logo = overlay?.querySelector<HTMLImageElement>(".brand-intro-logo");
    const backdrop = overlay?.querySelector<HTMLElement>(".brand-intro-backdrop");
    const target = document.querySelector<HTMLImageElement>(".site-header .brand-logo-image");

    if (!opening || !overlay || !logo || !backdrop || !target) {
      root.removeAttribute("data-brand-intro");
      return;
    }

    const openingElement = opening;
    const logoElement = logo;
    const backdropElement = backdrop;
    const targetElement = target;

    const html = document.documentElement;
    const previousOverflow = html.style.overflow;
    const previousGutter = html.style.scrollbarGutter;
    const previousInert = openingElement.inert;
    const animations: Animation[] = [];
    let finished = false;
    let revealTimer: number | undefined;

    const restore = () => {
      if (finished) return;
      finished = true;
      if (revealTimer !== undefined) window.clearTimeout(revealTimer);
      html.removeAttribute("data-brand-intro");
      html.style.overflow = previousOverflow;
      html.style.scrollbarGutter = previousGutter;
      openingElement.inert = previousInert;
      animations.forEach((animation) => animation.cancel());
    };

    const stopIfUnsupported = () => {
      if (!desktop.matches || !motion.matches) restore();
    };

    const animateAt = (
      element: HTMLElement,
      keyframes: Keyframe[],
      start: number,
      duration: number,
      easing: string,
    ) => {
      const animation = element.animate(keyframes, {
        delay: start,
        duration,
        easing,
        fill: "forwards",
      });
      animations.push(animation);
      return animation.finished.catch(() => undefined);
    };

    html.style.scrollbarGutter = "stable";
    html.style.overflow = "hidden";
    openingElement.inert = true;
    desktop.addEventListener("change", stopIfUnsupported);
    motion.addEventListener("change", stopIfUnsupported);

    const titleEase = "cubic-bezier(.22, 1, .36, 1)";
    const headerStartsAt = 1250 + 807 + 460;

    async function run() {
      try {
        await logoElement.decode();
      } catch {
        // Continue with the browser's normal image loading fallback.
      }
      if (finished) return;

      const targetRect = targetElement.getBoundingClientRect();
      const startRect = logoElement.getBoundingClientRect();
      const deltaX = targetRect.left + targetRect.width / 2 - (startRect.left + startRect.width / 2);
      const deltaY = targetRect.top + targetRect.height / 2 - (startRect.top + startRect.height / 2);
      const scale = targetRect.width / startRect.width;
      revealTimer = window.setTimeout(() => {
        if (!finished) root.dataset.brandIntro = "revealing";
      }, headerStartsAt);

      const running = [
        animateAt(logoElement, [{ opacity: 0 }, { opacity: 1 }], 0, 450, "linear"),
        animateAt(
          logoElement,
          [
            { transform: "translate3d(-50%, -50%, 0) scale(1)" },
            { transform: `translate3d(calc(-50% + ${deltaX}px), calc(-50% + ${deltaY}px), 0) scale(${scale})` },
          ],
          1250,
          807,
          titleEase,
        ),
      ];

      const reveal = (element: HTMLElement, start: number, duration = 620) => {
        running.push(animateAt(element, [
            { opacity: 0, transform: "translate3d(-12px, 0, 0)" },
            { opacity: 1, transform: "translate3d(0, 0, 0)" },
        ], headerStartsAt + start, duration, titleEase));
      };

      const chapterLinks = Array.from(
        document.querySelectorAll<HTMLElement>(".chapter-navigation-links a"),
      );
      const chapterStagger = 90;
      const chapterDuration = 620;
      const chapterStart = 260;
      chapterLinks.forEach((link, index) => {
        reveal(link, chapterStart + index * chapterStagger, chapterDuration);
      });
      const chaptersFinishAt = chapterLinks.length
        ? chapterStart + (chapterLinks.length - 1) * chapterStagger + chapterDuration
        : 0;
      const afterChapters = chaptersFinishAt + 100;
      const storyStart = Math.max(1240, afterChapters);
      const storyDelay = storyStart - 1240;

      const connection = document.querySelector<HTMLElement>(".header-connection");
      if (connection) reveal(connection, Math.max(860, afterChapters));

      const hero = (selector: string, start: number, duration = 980) => {
        document.querySelectorAll<HTMLElement>(selector).forEach((element) => {
          running.push(animateAt(element, [
            { opacity: 0, transform: "translate3d(0, 20px, 0)" },
            { opacity: 1, transform: "translate3d(0, 0, 0)" },
          ], headerStartsAt + start, duration, titleEase));
        });
      };

      hero(".story-chapter-0 .story-copy > .eyebrow, .story-chapter-0 h1", 1680 + storyDelay);
      hero(".story-chapter-0 .hero-description", 1860 + storyDelay);
      hero(".story-chapter-0 .hero-contact", 2040 + storyDelay);
      hero(".story-scroll-cue", 2400 + storyDelay);
      running.push(animateAt(
        document.querySelector<HTMLElement>(".story-stage") ?? backdropElement,
        [{ opacity: 0 }, { opacity: 1 }],
        headerStartsAt + storyStart,
        1440,
        "cubic-bezier(0, 0, .58, 1)",
      ));

      await Promise.all(running);
      if (finished) return;
      restore();
    }

    void run().catch(restore);

    return () => {
      desktop.removeEventListener("change", stopIfUnsupported);
      motion.removeEventListener("change", stopIfUnsupported);
      restore();
    };
  }, []);

  return (
    <div className="brand-intro" data-brand-intro-overlay aria-hidden="true">
      <div className="brand-intro-backdrop" />
      <Image
        className="brand-intro-logo"
        src={introImage}
        alt=""
        width={600}
        height={402}
        priority
        unoptimized
      />
    </div>
  );
}
