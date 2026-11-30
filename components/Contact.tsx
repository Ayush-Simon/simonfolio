"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP, ScrollTrigger, MQ } from "@/lib/gsap";
import { site } from "@/content/site";
import WavingAvatar, { wave } from "./WavingAvatar";

export default function Contact() {
  const root = useRef<HTMLElement>(null);
  const avatar = useRef<HTMLDivElement>(null);
  const toast = useRef<HTMLDivElement>(null);
  const [copiedOnce, setCopiedOnce] = useState(false);
  const c = site.contact;

  useGSAP(
    () => {
      gsap.matchMedia().add(MQ.motion, () => {
        // wave goodbye every time you arrive at the end
        ScrollTrigger.create({
          trigger: avatar.current,
          start: "top 75%",
          onEnter: () => wave(gsap, avatar.current, 3),
          onEnterBack: () => wave(gsap, avatar.current, 2),
        });
      });
    },
    { scope: root }
  );

  const copy = async () => {
    if (!(await copyText(c.email))) {
      window.location.href = `mailto:${c.email}`;
      return;
    }
    setCopiedOnce(true);
    const reduced = window.matchMedia(MQ.reduced).matches;
    gsap
      .timeline()
      .fromTo(toast.current, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: reduced ? 0 : 0.5, ease: "back.out(2)" })
      .to(toast.current, { autoAlpha: 0, y: 30, duration: reduced ? 0 : 0.3, ease: "power2.in" }, "+=1.8");
    if (!reduced) wave(gsap, avatar.current, 1);
  };

  return (
    <section id="contact" ref={root} className="pb-8 pt-24 md:pt-40">
      <div className="wrap flex flex-col items-center text-center">
        <div
          className="w-[min(60vw,260px)]"
          data-cursor="bye!"
          onPointerEnter={() => !window.matchMedia(MQ.reduced).matches && wave(gsap, avatar.current, 1)}
        >
          <WavingAvatar ref={avatar} sizes="260px" />
        </div>

        <div className="mt-6 grid w-full justify-items-center gap-5">
          <h2 className="max-w-full font-display text-huge leading-none tracking-[-0.02em]">{c.heading}</h2>
          <p className="max-w-md text-balance text-lg text-ink/70">{c.sub}</p>
        </div>

        <div className="mt-8 grid w-full max-w-sm min-w-0 gap-4">
          <p className="text-lg font-medium [overflow-wrap:anywhere]">{c.email}</p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <a href={`mailto:${c.email}`} className="btn">{c.mailApp}</a>
            <button type="button" onClick={copy} data-cursor={copiedOnce ? "copied" : "copy"} className="inline-flex min-h-12 items-center justify-center rounded-full border border-ink/40 px-4 py-3 hover:border-ink">
              {c.copyLabel}
            </button>
          </div>
        </div>

        <ul className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3">
          {c.socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noreferrer" className="text-lg underline decoration-ink/20 underline-offset-4 hover:decoration-ink">
                {s.label}
              </a>
            </li>
          ))}
        </ul>

        <footer className="mt-20 w-full border-t border-ink/15 pt-6">
          <p className="text-base">{c.footer}</p>
          <p className="label mt-1">
            © {new Date().getFullYear()} {site.name}
          </p>
        </footer>
      </div>

      <div
        ref={toast}
        role="status"
        className="invisible fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 rounded-full bg-ink px-5 py-3 text-paper opacity-0"
      >
        {c.copied}
      </div>
    </section>
  );
}

async function copyText(text: string) {
  // try the synchronous copy first, while we still have the click's user activation
  // (some embedded browsers deny the async clipboard API)
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.cssText = "position:fixed;opacity:0";
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {}
  ta.remove();
  if (ok) return true;
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
