import { useMemo, useEffect, useRef, useState } from "react";
import { speed } from "@/lib/deck-controls";
import type { DeckTrack } from "@/lib/track";

type Props = {
  side: string;
  track: DeckTrack;
  tempo: number;
  playing: boolean;
  position: () => number;
  seek: (seconds: number) => void;
  load: (file: File) => Promise<void>;
};

function clock(seconds: number) {
  return Math.floor(seconds/60) + ":" + String(Math.floor(seconds%60)).padStart(2,"0");
}

export default function TrackStrip({ side, track, tempo, playing, position, seek, load }: Props) {
  const [message,setMessage] = useState("");
  const [time,setTime] = useState(0);
  const fileInput = useRef<HTMLInputElement>(null);
  const duration = track.buffer.duration;
  const wave = useMemo(() => track.peaks.map((peak,i) => {
    const h = Math.max(1,Math.round(peak*30));
    return `M${i*2+1} ${32-h}v${2*h}`;
  }).join(""), [track]);
  useEffect(() => {
    const refresh = () => setTime(position());
    refresh();
    if (!playing) return;
    const timer = window.setInterval(refresh, 65);
    return () => clearInterval(timer);
  }, [position,playing]);

  return <div className="track-strip" role="group" aria-label={`Deck ${side} track`}>
    <div className="track-meta">
      <b>{side}</b>
      <strong title={track.name}>{track.name}</strong>
      <span title="Estimated playback tempo">{track.bpm ? Math.round(track.bpm * speed(tempo)) : "—"} BPM</span>
      <input ref={fileInput} hidden type="file" accept="audio/*,.mp3,.wav,.m4a,.aac,.flac,.ogg"
        aria-label={`Choose song for deck ${side}`} onChange={async event => {
          const file = event.currentTarget.files?.[0];
          if (!file) return;
          event.currentTarget.value = "";
          setMessage("Loading…");
          try {
            await load(file);
            setMessage("");
          } catch {
            setMessage("Can’t read file. Try MP3 or WAV.");
          }
        }} />
      <button disabled={message==="Loading…"} onClick={() => fileInput.current?.click()}
        aria-label={`Load song on deck ${side}`}>Load</button>
    </div>
    <div className="track-wave">
      <svg viewBox="0 0 480 64" preserveAspectRatio="none" aria-hidden="true">
        <path stroke="currentColor" strokeWidth="1.5" d={wave} />
      </svg>
      <div style={{width:(100*time/duration)+"%"}} />
      <input type="range" min={0} max={Math.max(.001,duration-.001)} step=".001" value={time}
        aria-label={`Seek deck ${side}`} aria-valuetext={clock(time)} onChange={event => {
          const next = +event.target.value;
          setTime(next);
          seek(next);
        }} />
    </div>
    <div className="track-time"><span role="status">{message}</span>{clock(time)} / {clock(duration)}</div>
  </div>;
}
