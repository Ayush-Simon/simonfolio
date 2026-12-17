"use client";

import { useEffect, useRef } from "react";
import type { mountDeck } from "@/lib/deck-renderer";

export default function DeckStage() {
  const surface = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = surface.current!;
    const controls = canvas.parentElement!.querySelector<HTMLElement>(".deck-surface")!;
    const section = canvas.closest("section")!;
    const stage = canvas.closest<HTMLElement>(".deck-stage")!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let renderer: ReturnType<typeof mountDeck> | undefined;
    let inView = false, loading = false, disposed = false, frame = 0;
    let lastProgress = -1;
    function paint() {
      frame = 0;
      if (!inView) return;
      if (!renderer) {
        const scale = Math.min(canvas.clientWidth / 1000, canvas.clientHeight / 570);
        controls.style.transform = `translate(${canvas.clientWidth / 2}px,${canvas.clientHeight / 2}px) scale(${scale})`;
        return;
      }
      const distance = section.offsetHeight - stage.offsetHeight;
      const p = distance > 0 ? Math.max(0,Math.min(1,-section.getBoundingClientRect().top/distance)) : .5;
      if (p === lastProgress && canvas.dataset.ready !== undefined) return;
      lastProgress = p;
      renderer.draw(p);
      stage.style.setProperty("--mix", String(p));
      canvas.style.opacity = "1";
      canvas.dataset.ready = "";
    }
    function queue() {
      if (inView && !frame) frame=requestAnimationFrame(paint);
    }
    async function load() {
      if (reduced.matches || disposed || loading || renderer) return;
      loading=true;
      try {
        const { mountDeck } = await import("@/lib/deck-renderer");
        if (!disposed && !reduced.matches) renderer=mountDeck(canvas);
        queue();
      } catch { /* The illustrated poster remains available without WebGL. */ }
      finally { loading=false; }
    }
    function motionChanged() {
      if (reduced.matches) {
        canvas.style.opacity="0";
        delete canvas.dataset.ready;
        renderer?.dispose();
        renderer=undefined;
        queue();
      } else if (inView) void load();
    }
    const observer = new IntersectionObserver(([entry])=>{
      inView=entry.isIntersecting;
      if (inView) { void load(); queue(); }
    }, {rootMargin:"450px"});
    observer.observe(section);
    const size = new ResizeObserver(() => { lastProgress = -1; queue(); });
    size.observe(canvas);
    window.addEventListener("scroll",queue,{passive:true});
    reduced.addEventListener("change",motionChanged);
    return ()=>{
      disposed=true;
      observer.disconnect();size.disconnect();cancelAnimationFrame(frame);
      window.removeEventListener("scroll",queue);
      reduced.removeEventListener("change",motionChanged);
      renderer?.dispose();
    };
  },[]);
  return <canvas ref={surface} className="deck-canvas" aria-hidden="true" />;
}
