"use client";

import { useEffect, useState } from "react";

const NEXT = new Set(["ArrowDown", "ArrowRight", "PageDown", " "]);
const PREV = new Set(["ArrowUp", "ArrowLeft", "PageUp"]);

export function PitchControls({ total }: { total: number }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const slides = Array.from(document.querySelectorAll<HTMLElement>("[data-slide]"));
    // The slide crossing the middle of the viewport is the current one, however tall it is.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent(slides.indexOf(entry.target as HTMLElement));
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    // Slides play their entrance once, the first time a bit of them shows.
    const reveal = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.seen = "";
          reveal.unobserve(entry.target);
        }
      },
      { threshold: 0.15 },
    );
    slides.forEach((slide) => {
      observer.observe(slide);
      reveal.observe(slide);
    });
    document.querySelector<HTMLElement>("[data-pitch]")!.dataset.ready = "";

    const onKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const step = NEXT.has(event.key) ? 1 : PREV.has(event.key) ? -1 : 0;
      if (!step) return;
      event.preventDefault();
      const from = slides.filter((slide) => slide.getBoundingClientRect().top <= 10).length - 1;
      const target = slides[Math.min(slides.length - 1, Math.max(0, from + step))];
      target?.scrollIntoView({ behavior: "smooth" });
    };
    window.addEventListener("keydown", onKey);

    return () => {
      observer.disconnect();
      reveal.disconnect();
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div className="flex items-center gap-4 text-sm font-medium tabular-nums tracking-[-0.02em] text-white/45">
      <span>
        <span className="text-white">{String(current + 1).padStart(2, "0")}</span> /{" "}
        {String(total).padStart(2, "0")}
      </span>
      <span className="hidden h-px w-24 bg-white/15 sm:block">
        <span
          className="block h-px bg-brand transition-[width] duration-500"
          style={{ width: `${((current + 1) / total) * 100}%` }}
        />
      </span>
    </div>
  );
}
