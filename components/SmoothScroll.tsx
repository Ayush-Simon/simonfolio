"use client";

import { useEffect } from "react";
import type Lenis from "lenis";

declare global {
  interface Window {
    smoothScroll?: Lenis;
  }
}

export default function SmoothScroll() {
  useEffect(() => {
    const desktop = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let disposed = false;
    let instance: Lenis | undefined;
    function cleanup() {
      instance?.destroy();
      if (window.smoothScroll === instance) delete window.smoothScroll;
      instance = undefined;
    }
    function update() {
      if (!desktop.matches) return cleanup();
      void import("lenis").then(({default: Lenis}) => {
        if (disposed || !desktop.matches || instance) return;
        instance = new Lenis({ lerp: 0.1, anchors: true, autoRaf: true });
        window.smoothScroll = instance;
      });
    }
    update();
    desktop.addEventListener("change", update);
    return () => {
      disposed = true;
      desktop.removeEventListener("change", update);
      cleanup();
    };
  }, []);

  return null;
}
