"use client";

import { useRef } from "react";
import { gsap, useGSAP, MQ } from "@/lib/gsap";
import { site } from "@/content/site";
import WavingAvatar, { wave } from "./WavingAvatar";
import SkyCaption from "./SkyCaption";

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const avatar = useRef<HTMLDivElement>(null);
  const tilt = useRef<HTMLDivElement>(null);
  const { hello, line, action, secondary } = site.hero;

  useGSAP(
    () => {
      // avatar leans toward the mouse (max ~8deg)
      gsap.matchMedia().add(`${MQ.motion} and ${MQ.finePointer}`, () => {
        wave(gsap, avatar.current, 2);
        const rx = gsap.quickTo(tilt.current, "rotationX", { duration: 0.8, ease: "power3" });
        const ry = gsap.quickTo(tilt.current, "rotationY", { duration: 0.8, ease: "power3" });
        const move = (e: PointerEvent) => {
          ry((e.clientX / window.innerWidth - 0.5) * 16);
          rx(-(e.clientY / window.innerHeight - 0.5) * 16);
        };
        window.addEventListener("pointermove", move, { passive: true });
        return () => window.removeEventListener("pointermove", move);
      });
    },
    { scope: root }
  );

  const waveAgain = () => {
    if (!window.matchMedia(MQ.reduced).matches) wave(gsap, avatar.current, 2);
  };

  return (
    <section id="top" ref={root} className="flex min-h-svh flex-col justify-center pb-12 pt-24">
      <div className="wrap flex flex-col items-center text-center">
        <div className="w-[clamp(190px,34vh,330px)]" style={{ perspective: 900 }}>
          <div ref={tilt} className="will-change-transform">
            <div onPointerEnter={waveAgain} data-cursor="hi!">
              <WavingAvatar ref={avatar} priority sizes="330px" />
            </div>
          </div>
        </div>

        <p className="mt-4 font-display text-[clamp(1.5rem,2.8vw,2.4rem)] italic leading-none">{hello}</p>
        <h1 className="max-w-5xl font-display text-[clamp(3.2rem,9vw,8rem)] leading-[0.92] tracking-[-0.01em] [word-spacing:-0.02em]">
          {site.owner}
        </h1>
        <p className="mt-5 max-w-md text-lg leading-snug md:text-xl">{line}</p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          <a href={action.href} className="btn">
            {action.label}
          </a>
          <a href={secondary.href} className="text-base underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
            {secondary.label}
          </a>
        </div>
        <SkyCaption className="label mt-8" />
      </div>
    </section>
  );
}
