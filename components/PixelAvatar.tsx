"use client";

import Image from "next/image";
import { useRef } from "react";

export default function PixelAvatar({ dj = false }: { dj?: boolean }) {
  const surface = useRef<HTMLCanvasElement>(null);
  const size = dj ? 64 : 28;
  return (
    <span className={dj ? "pixel-avatar hero-portrait" : "pixel-avatar"}>
      <Image src={dj ? "/avatar/dj.webp" : "/avatar/wave.webp"} alt=""
        width={dj ? 500 : 56} height={dj ? 500 : 56} loading="eager"
        fetchPriority={dj ? "high" : "auto"}
        onLoad={({currentTarget: image}) => {
          const ctx = surface.current?.getContext("2d");
          if (!ctx) return;
          ctx.imageSmoothingQuality = "high";
          ctx.drawImage(image, 0, 0, size, size);
          const pixels = ctx.getImageData(0, 0, size, size);
          const data = pixels.data;
          const palette = [[25,36,31],[60,74,62],[107,122,101],[161,175,149],[211,223,193]];
          for (let i = 0; i < data.length; i += 4) {
            const value = data[i] * .3 + data[i+1] * .6 + data[i+2] * .1;
            data.set(palette[Math.round(value / 255 * 4)], i);
            data[i+3] = data[i+3] > 95 ? 255 : 0;
          }
          ctx.putImageData(pixels, 0, 0);
          image.style.visibility = "hidden";
        }} />
      <canvas ref={surface} width={size} height={size} aria-hidden="true" />
    </span>
  );
}
