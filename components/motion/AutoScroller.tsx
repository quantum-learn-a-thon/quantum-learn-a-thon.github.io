"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface AutoScrollerProps {
  items: ReactNode[];
  /** Pixels per second. */
  speed?: number;
  label: string;
  /** Distance moved by the arrow buttons. */
  step?: number;
  reverse?: boolean;
  className?: string;
  gapClass?: string;
}

/**
 * Infinite horizontal carousel that drifts on its own but stays controllable:
 * pauses on hover / touch / keyboard focus, can be dragged with the mouse,
 * swiped or trackpad-scrolled, and has prev/next buttons. Resumes when the
 * pointer leaves.
 */
export default function AutoScroller({
  items,
  speed = 40,
  label,
  step = 400,
  reverse = false,
  className = "",
  gapClass = "gap-5",
}: AutoScrollerProps) {
  const viewport = useRef<HTMLDivElement>(null);
  const paused = useRef(false);
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pos = useRef(0);

  useEffect(() => {
    const el = viewport.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const half = () => el.scrollWidth / 2;

    // Keep the scroll position inside the middle so it can loop both ways.
    const wrap = () => {
      const h = half();
      if (h <= 0) return;
      if (el.scrollLeft >= h) el.scrollLeft -= h;
      else if (el.scrollLeft <= 0) el.scrollLeft += h;
    };

    if (reverse) el.scrollLeft = half() / 2;
    pos.current = el.scrollLeft;

    let raf = 0;
    let last = performance.now();
    const tick = (t: number) => {
      const dt = Math.min(64, t - last);
      last = t;
      if (!paused.current && !reduced) {
        pos.current += ((reverse ? -1 : 1) * speed * dt) / 1000;
        el.scrollLeft = pos.current;
        wrap();
        if (Math.abs(el.scrollLeft - pos.current) > 2) pos.current = el.scrollLeft;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onScroll = () => {
      if (paused.current) {
        wrap();
        pos.current = el.scrollLeft;
      }
    };
    el.addEventListener("scroll", onScroll, { passive: true });

    // mouse drag
    let dragging = false;
    let startX = 0;
    let startLeft = 0;
    const down = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      dragging = true;
      startX = e.clientX;
      startLeft = el.scrollLeft;
      el.setPointerCapture(e.pointerId);
      el.style.cursor = "grabbing";
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      el.scrollLeft = startLeft - (e.clientX - startX);
    };
    const up = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      el.releasePointerCapture(e.pointerId);
      el.style.cursor = "";
    };
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);

    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("scroll", onScroll);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
    };
  }, [speed, reverse]);

  const pause = () => {
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
    paused.current = true;
  };
  const resumeSoon = (ms = 0) => {
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => {
      paused.current = false;
      if (viewport.current) pos.current = viewport.current.scrollLeft;
    }, ms);
  };

  const nudge = (dir: 1 | -1) => {
    pause();
    viewport.current?.scrollBy({ left: dir * step, behavior: "smooth" });
    // buttons are often tapped on touch screens where there's no "pointer leave"
    resumeSoon(3000);
  };

  return (
    <div
      className={`group/scroller relative ${className}`}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={pause}
      onMouseLeave={() => resumeSoon(0)}
      onTouchStart={pause}
      onTouchEnd={() => resumeSoon(2500)}
      onFocusCapture={pause}
      onBlurCapture={() => resumeSoon(1500)}
    >
      <div
        ref={viewport}
        className="no-scrollbar edge-fade cursor-grab overflow-x-auto overscroll-x-contain select-none"
      >
        <div className={`flex w-max ${gapClass}`}>
          {items.map((item, i) => (
            <div key={`a-${i}`} className="shrink-0">
              {item}
            </div>
          ))}
          {items.map((item, i) => (
            <div key={`b-${i}`} className="shrink-0" aria-hidden="true" inert>
              {item}
            </div>
          ))}
        </div>
      </div>

      <div className="pointer-events-none absolute inset-y-0 left-0 right-0 flex items-center justify-between px-2 sm:px-4">
        {[-1, 1].map((dir) => (
          <button
            key={dir}
            type="button"
            onClick={() => nudge(dir as 1 | -1)}
            aria-label={dir < 0 ? `Scroll ${label} left` : `Scroll ${label} right`}
            className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#05060f]/80 text-white opacity-100 backdrop-blur transition hover:border-white/40 hover:bg-white hover:text-slate-950 md:opacity-0 md:group-hover/scroller:opacity-100 md:focus-visible:opacity-100"
          >
            {dir < 0 ? <ChevronLeft className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
          </button>
        ))}
      </div>
    </div>
  );
}
