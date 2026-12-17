"use client";

import PixelIcon from "@/components/PixelIcon";
import { unboxingSource } from "@/lib/unboxing-source";

export default function WatchUnboxing() {
  return <a className="watch-edit" href={unboxingSource} onClick={event => {
    const frame = document.getElementById("macbook-film");
    const video = frame?.querySelector("video");
    if (!frame || !video || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    // Request playback inside the click gesture, including on mobile Safari.
    void video.play().catch(() => video.focus({ preventScroll: true }));
    if (window.smoothScroll) window.smoothScroll.scrollTo(frame, { immediate: true });
    else frame.scrollIntoView({ block: "center", behavior: "instant" });
    video.focus({ preventScroll: true });
  }}>Watch my 27-second edit <span aria-hidden="true"><PixelIcon name="play" /></span></a>;
}
