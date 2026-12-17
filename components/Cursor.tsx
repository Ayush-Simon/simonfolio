"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

/**
 * Small dot that follows the pointer. Over anything with data-cursor="label"
 * it grows into a pill showing that label. Off on touch devices.
 */
export default function Cursor() {
  const onDesktop = usePathname() === "/";
  const dot = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState("");

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (onDesktop || !enabled || !dot.current) return;
    const el = dot.current;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      el.style.visibility = "visible";
      el.style.opacity = "1";
      document.documentElement.classList.add("has-cursor");
      const target = (e.target as Element | null)?.closest<HTMLElement>("[data-cursor], a, button, input");
      setLabel(target ? target.dataset.cursor ?? "" : "");
      el.dataset.hover = target ? "true" : "false";
    };
    const leave = () => {
      el.style.visibility = "hidden";
      document.documentElement.classList.remove("has-cursor");
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [enabled, onDesktop]);

  if (onDesktop || !enabled) return null;

  return (
    <div
      ref={dot}
      data-site-cursor
      aria-hidden
      data-hover="false"
      className="group pointer-events-none fixed left-0 top-0 z-[100] invisible opacity-0"
    >
      <div
        className={`h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink transition-[transform,opacity] duration-300 ease-out ${
          label ? "scale-50" : "group-data-[hover=true]:scale-[3.2] group-data-[hover=true]:opacity-40"
        }`}
      />
      <span
        className={`absolute left-3 top-3 whitespace-nowrap rounded-full bg-ink px-3 py-1 text-sm text-paper transition-[transform,opacity] duration-200 ease-out ${
          label ? "scale-100 opacity-100" : "scale-75 opacity-0"
        }`}
      >
        {label}
      </span>
    </div>
  );
}
