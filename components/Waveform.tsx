"use client";

import { analyser } from "@/lib/mixer";
import { useEffect, useRef } from "react";

export default function Waveform() {
  const surface = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = surface.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let visible = false;
    let last = -100;
    let ink = "";
    const samples = new Float32Array(2048);

    function draw(time: number) {
      if (!canvas || !ctx) return;
      const { width, height } = canvas;
      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = ink;
      if (analyser) {
        analyser.getFloatTimeDomainData(samples);
        ctx.globalAlpha = .94;
        ctx.beginPath();
        for (let x = 0; x < width; x++) {
          const sample = samples[Math.floor(x * samples.length / width)];
          ctx.lineTo(x, height * (.5 - Math.max(-.48, Math.min(.48, sample * 1.65))));
        }
        ctx.stroke();
        return;
      }
      const t = time / 1000;
      for (let i = 0; i < 8; i++) {
        const phase = t * (1 + i * .08) + i * 1.7;
        ctx.globalAlpha = i < 2 ? .58 : .24;
        ctx.beginPath();
        for (let x = 0; x <= width; x++) {
          const u = x / width * 18;
          const pulse = .55 + .35 * Math.sin(u * .8 - phase);
          const signal = Math.sin(u * 2 + phase) + .42 * Math.sin(u * 6 - phase)
            + .22 * Math.cos(u * 14 + phase) + .12 * Math.sin(x * 1.7 + phase * 3);
          const amplitude = i < 4 ? .08 : .26;
          ctx.lineTo(x, Math.round(height * (.5 + amplitude * pulse * signal)) + .5);
        }
        ctx.stroke();
      }
    }

    function tick(time: number) {
      if (time - last >= 40) {
        draw(time);
        last = time;
      }
      frame = requestAnimationFrame(tick);
    }

    function refresh() {
      cancelAnimationFrame(frame);
      if (!canvas || !visible || document.hidden) return;
      ink = getComputedStyle(canvas).color;
      canvas.width = Math.min(850, Math.ceil(canvas.clientWidth / 2));
      canvas.height = Math.ceil(canvas.clientHeight / 2);
      draw(0);
      if (!reduced.matches && document.documentElement.dataset.motion !== "Still") frame = requestAnimationFrame(tick);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });
    observer.observe(canvas);
    const resize = new ResizeObserver(refresh);
    resize.observe(canvas);
    reduced.addEventListener("change", refresh);
    window.addEventListener("lcd-change", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      observer.disconnect();
      resize.disconnect();
      reduced.removeEventListener("change", refresh);
      window.removeEventListener("lcd-change", refresh);
      document.removeEventListener("visibilitychange", refresh);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas aria-hidden="true" ref={surface} className="lcd-scope" />;
}
