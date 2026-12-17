"use client";

import PixelIcon from "@/components/PixelIcon";
import { useEffect, useRef, useState } from "react";

import { unboxingSource as source } from "@/lib/unboxing-source";

export default function UnboxingVideo() {
  const slot = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [outside, setOutside] = useState(false);
  const [playing, setPlaying] = useState(false);
  const floating = outside && playing;

  useEffect(() => {
    if (!slot.current) return;
    const observer = new IntersectionObserver(([entry]) => setOutside(!entry.isIntersecting));
    observer.observe(slot.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={slot} className="unboxing-slot">
      <div className={floating ? "unboxing-player is-floating" : "unboxing-player"}>
        <video ref={video} controls playsInline preload="none"
          poster="/editing/work/macbook-unboxing.jpg" aria-label="MacBook unboxing by Ayush Simon Barwa"
          onPlay={() => setPlaying(true)} onEnded={() => setPlaying(false)} onPause={() => setPlaying(false)}>
          <source src={source} type="video/mp4" />
          <a href={source}>Open MacBook Unboxing</a>
        </video>
        {floating && <button className="unboxing-dismiss" onClick={() => video.current?.pause()} aria-label="Pause and close mini player"><PixelIcon name="close" /></button>}
      </div>
    </div>
  );
}
