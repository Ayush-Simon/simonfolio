"use client";

import { useEffect, useRef } from "react";

export default function DesktopMotion() {
  const eyes = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = eyes.current;
    const desktop = layer?.closest(".desk");
    if (!layer || !desktop) return;
    const pointerLayer = layer;

    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (motion.matches) entry.target.animate(
          [{ opacity: .2, transform: "translateY(24px)" }, { opacity: 1, transform: "none" }],
          { duration: 480, easing: "ease-out" }
        );
      }
    });
    for (const item of desktop.querySelectorAll("[data-desk-reveal]")) observer.observe(item);

    const pointer = matchMedia("(hover: hover) and (pointer: fine)");
    function followPointer() {
      let lastX = 0;
      let lastY = 0;
      let visible = false;

      function hide() {
        visible = false;
        pointerLayer.removeAttribute("data-visible");
      }

      function move(event: PointerEvent) {
        if (event.pointerType !== "mouse" || desktop?.querySelector("dialog[open]")) {
          hide();
          return;
        }
        const x = Math.max(35, Math.min(window.innerWidth - 39, event.clientX + 26));
        const y = Math.max(28, Math.min(window.innerHeight - 32, event.clientY + 24));
        pointerLayer.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        if (!visible) {
          lastX = event.clientX;
          lastY = event.clientY;
          pointerLayer.setAttribute("data-visible", "");
          visible = true;
        }
        const lookX = Math.max(-4, Math.min(4, (event.clientX - lastX) * 0.32));
        const lookY = Math.max(-5, Math.min(3, (event.clientY - lastY) * 0.32));
        pointerLayer.style.setProperty("--look-x", `${lookX}px`);
        pointerLayer.style.setProperty("--look-y", `${lookY}px`);
        lastX = event.clientX;
        lastY = event.clientY;
      }

      window.addEventListener("pointermove", move, { passive: true });
      window.addEventListener("pointerdown", move, { passive: true });
      document.documentElement.addEventListener("pointerleave", hide);
      window.addEventListener("blur", hide);
      return () => {
        hide();
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerdown", move);
        document.documentElement.removeEventListener("pointerleave", hide);
        window.removeEventListener("blur", hide);
      };
    }
    let detach: (() => void) | undefined;
    function update() {
      detach?.();
      detach = pointer.matches && motion.matches ? followPointer() : undefined;
    }
    update();
    pointer.addEventListener("change", update);
    motion.addEventListener("change", update);
    return () => {
      observer.disconnect();
      detach?.();
      pointer.removeEventListener("change", update);
      motion.removeEventListener("change", update);
    };
  }, []);

  return <div ref={eyes} className="desk-eyes" aria-hidden="true"><i /><i /></div>;
}
