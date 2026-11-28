"use client";

import { useEffect } from "react";

// Desktop: the pinned portrait follows the part of the letter crossing the middle of the screen.
export default function PhotoSync() {
  useEffect(() => {
    const stack = document.querySelector<HTMLElement>(".jc__stack");
    if (!stack) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) stack.dataset.active = (e.target as HTMLElement).dataset.seg;
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll("[data-seg]").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);
  return null;
}
