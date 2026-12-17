"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { createMixer, makeLoop } from "@/lib/mixer";
import TrackStrip from "./TrackStrip";
import { describeTrack, type DeckTrack } from "@/lib/track";
import DeckStage from "./DeckStage";
import { Control, Jog } from "./DeckControls";
import { channelKnobs, deckNames, initialMix, masterKnobs, readout } from "@/lib/deck-controls";
import Waveform from "./Waveform";

export default function Mixer() {
  const mixer = useRef<ReturnType<typeof createMixer> | null>(null);
  const pair = useRef<HTMLDivElement>(null);
  const [tracks,setTracks] = useState<DeckTrack[]>([]);
  const positions = useRef([0,0]);
  const [active, setActive] = useState([false, false]);
  const [values, setValues] = useState(initialMix);
  const [view,setView] = useState("Full");
  const [current, setCurrent] = useState("");
  const { Crossfade: fade, Volume: volume } = values;

  function update(name: string, value: number) {
    setValues(previous => ({...previous, [name]:value}));
    setCurrent(name);
  }
  const [error, setError] = useState(false);
  const playing = active.some(Boolean);

  function stop() {
    positions.current = [0,0];
    mixer.current?.close();
    mixer.current = null;
    setActive([false, false]);
    setCurrent("");
  }

  useEffect(() => {
    const prepare = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      prepare.disconnect();
      setTracks(["Bass","Bells"].map((name,i) => describeTrack(name,makeLoop(i),true)));
    }, {rootMargin:"600px"});
    if (pair.current) prepare.observe(pair.current);
    function onPlay(event: Event) {
      if (event.target instanceof HTMLVideoElement) stop();
    }
    document.addEventListener("play", onPlay, true);
    window.addEventListener("pagehide", stop);
    return () => {
      prepare.disconnect();
      document.removeEventListener("play", onPlay, true);
      window.removeEventListener("pagehide", stop);
      mixer.current?.close();
    };
  }, []);

  useEffect(() => {
    mixer.current?.mix(active, values);
  }, [active, values]);

  function start() {
    if (!tracks.length) return;
    if (mixer.current) return mixer.current;
    try {
      const engine = createMixer(tracks.map(track => track.buffer));
      engine.channels.forEach((channel,i) => channel.seek(positions.current[i]));
      mixer.current = engine;
      void engine.resume().catch(() => {
        if (mixer.current === engine) {
          stop();
          setError(true);
        }
      });
      document.querySelectorAll("video").forEach(video => video.pause());
      setError(false);
      engine.mix(active, values);
      return engine;
    } catch {
      stop();
      setError(true);
    }
  }

  function toggle(index: number) {
    const next = active.map((on,i) => i === index ? !on : on);
    const engine = start();
    if (!engine) return;
    if (next[index] && active[1-index] && tracks.every(t => t.demo) && !engine.channels[index].position()) {
      engine.channels[index].seek(engine.channels[1-index].position());
    }
    setActive(next);
  }

  async function load(index: number,file: File) {
    const decoder = new OfflineAudioContext(2,1,44100);
    const buffer = await decoder.decodeAudioData(await file.arrayBuffer());
    const track = describeTrack(file.name.replace(/\.[^.]+$/,""),buffer);
    mixer.current?.channels[index].load(buffer);
    positions.current[index] = 0;
    setTracks(previous => previous.map((old,i) => i === index ? track : old));
    setActive(previous => previous.map((on,i) => i === index ? false : on));
    setValues(previous => ({...previous,[deckNames[index]+" Tempo"]:50}));
    setCurrent("");
  }

  function cue(index: number, seconds: number) {
    const engine = start();
    if (!engine) return;
    engine.channels[index].seek(seconds);
    setActive(previous => previous.map((on,i) => on || i === index));
    setCurrent("");
  }

  return <>
    <div ref={pair} className="track-pair">
      {tracks.map((track,i) =>
        <TrackStrip key={i} side={deckNames[i]} track={track} playing={active[i]}
          tempo={values[deckNames[i]+" Tempo"]}
          position={() => mixer.current?.channels[i].position() ?? positions.current[i]}
          seek={seconds => {
            positions.current[i] = seconds;
            mixer.current?.channels[i].seek(seconds);
          }}
          load={file => load(i,file)} />)}
    </div>
    <div className="deck-views" role="group" aria-label="Controller view">
      {["Full","Deck A","Mixer","Deck B"].map(name =>
        <button key={name} aria-label={"View "+name} aria-pressed={view === name} onClick={() => setView(name)}>{name}</button>)}
    </div>
    <div className="deck-viewport" data-view={view}>
      <figure className="deck-display" aria-label="Pioneer DDJ-FLX4 interactive mixer">
        <DeckStage />
        <div className="deck-surface">
          {deckNames.map((side,index) => {
            const direction = index ? 1 : -1;
            const x = direction*15;
            const column = direction*2.25;
            return <div key={side} data-side={side}>
              <Jog side={side} x={x} tempo={values[side+" Tempo"]} playing={active[index]}
                toggle={() => toggle(index)}
                scratch={(delta,elapsed) => {
                  const engine = start();
                  if (!engine) return;
                  engine.channels[index].scratch(delta,elapsed);
                }}
                release={() => {
                  mixer.current?.channels[index].release();
                }} />
              {channelKnobs.map((name,i) =>
                <Control key={name} x={column} z={-9.45+i*2.62} name={side+" "+name}
                  value={values[side+" "+name]} update={update} />)}
              <Control kind="vertical" x={column} z={6.76} name={side+" Level"} value={values[side+" Level"]} update={update} />
              <Control kind="vertical" x={x+6} z={7.5} name={side+" Tempo"} value={values[side+" Tempo"]} bpm={tracks[index]?.bpm} update={update} />
              {Array.from({length:8},(_,i) =>
                <button key={i} className="hot-pad" aria-label={`Deck ${side} beat ${i+1}`}
                  style={{left:(x-3.15+(i%4)*2.1)*20,top:i<4 ? 142 : 188.8}}
                  onClick={() => cue(index,i*60/(tracks[index]?.bpm || 120))} />)}
              <button className="transport" style={{left:(x-6.25)*20,top:134}}
                aria-label={`Cue ${side}`} onClick={() => cue(index,0)}>C</button>
              <button className="transport" style={{left:(x-6.25)*20,top:193}}
                aria-label={`Toggle ${side}`} aria-pressed={active[index]} onClick={() => toggle(index)}>▶</button>
            </div>;
          })}
          {masterKnobs.map(({x,z,name}) =>
            <Control key={name} x={x} z={z} name={name} value={values[name]} update={update} />)}
          <Control kind="horizontal" x={0} z={11.12} name="Crossfade" value={fade} update={update} />
        </div>
      </figure>
    </div>
    <div className="mixer" role="group" aria-label="DJ mixer">
      <div className="mix-readout">
        <Waveform />
        <output>{current ? current+" · "+readout(current,values[current],tracks[deckNames.findIndex(side => current.startsWith(side+" "))]?.bpm) : "Tap to play · Drag wheels to scratch"}</output>
      </div>
      <div className="mixer-row">
        {deckNames.map((name,i) =>
          <button key={name} aria-pressed={active[i]} onClick={() => toggle(i)}>
            {active[i] ? "Pause" : "Play"} {name}
          </button>)}
        <label>Crossfade A / B<input type="range" value={fade} onChange={e => update("Crossfade",+e.target.value)}
          aria-valuetext={`Deck A ${100-fade}%, deck B ${fade}%`} /></label>
        <label>Volume {volume}%<input type="range" value={volume} onChange={e => update("Volume",+e.target.value)} /></label>
      </div>
      {playing && createPortal(<button className="stop-mix" aria-label="Stop mix" onClick={stop}>■ Stop mix</button>, document.body)}
      {error && <p role="alert">Audio unavailable. Enable sound in your browser and try again.</p>}
    </div>
  </>;
}
