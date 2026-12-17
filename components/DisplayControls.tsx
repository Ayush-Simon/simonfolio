"use client";

import { useEffect, useRef, useState } from "react";
import PixelIcon from "./PixelIcon";
import { site } from "@/content/site";

const choices = {
  screen: ["Green", "Amber", "Mono"],
  motion: ["Auto", "Still"],
  clicks: ["Off", "On"],
};
type Preferences = Record<keyof typeof choices, string>;
const defaults: Preferences = {screen: "Green", motion: "Auto", clicks: "Off"};

function apply(settings: Preferences) {
  document.documentElement.dataset.screen = settings.screen;
  document.documentElement.dataset.motion = settings.motion;
  window.dispatchEvent(new Event("lcd-change"));
}

function Indicators() {
  const [time, setTime] = useState("");
  const [online, setOnline] = useState(true);
  const [battery, setBattery] = useState<number>();
  useEffect(() => {
    const clock = new Intl.DateTimeFormat("en-GB", {timeZone: site.sky.timezone, hour:"2-digit", minute:"2-digit"});
    function update() {
      setTime(clock.format(new Date()));
      setOnline(navigator.onLine);
    }
    update();
    const timer = setInterval(update, 10000);
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    const controller = new AbortController();
    type Battery = EventTarget & {level: number};
    const device = navigator as Navigator & {getBattery?: () => Promise<Battery>};
    device.getBattery?.().then(status => {
      if (controller.signal.aborted) return;
      const read = () => setBattery(Math.round(status.level * 100));
      read();
      status.addEventListener("levelchange", read, {signal: controller.signal});
    }).catch(() => {});
    return () => {
      clearInterval(timer);
      controller.abort();
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);
  const connection = online ? "Online" : "Offline";
  return <div className="indicators">
    <time title="Bhubaneswar, India">{time} IST</time>
    <span className="signal" role="img" title={connection} aria-label={connection} data-online={online}><i/><i/><i/></span>
    {battery !== undefined && <span className="battery" role="img" title={battery+"%"} aria-label={battery+"% battery"}><i style={{width:battery+"%"}}/></span>}
  </div>;
}

export default function DisplayControls() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [settings, setSettings] = useState(defaults);
  const sound = useRef<AudioContext | null>(null);

  useEffect(() => {
    const saved = {...defaults};
    try {
      const value = JSON.parse(localStorage.getItem("simon-lcd") || "{}");
      for (const key of Object.keys(choices) as (keyof Preferences)[]) {
        if (choices[key].includes(value[key])) saved[key] = value[key];
      }
    } catch { /* Private browsing may disable storage. */ }
    setSettings(saved);
    apply(saved);
    return () => { void sound.current?.close(); };
  }, []);

  useEffect(() => {
    function click(event: MouseEvent) {
      if (!(event.target instanceof Element) || !event.target.closest("a, button, summary")) return;
      if (!window.AudioContext) return;
      const context = sound.current ??= new AudioContext();
      void context.resume();
      const tone = context.createOscillator();
      const gain = context.createGain();
      tone.type = "square";
      tone.frequency.value = 760;
      gain.gain.value = .025;
      gain.gain.exponentialRampToValueAtTime(.0001, context.currentTime + .05);
      tone.connect(gain).connect(context.destination);
      tone.start();
      tone.stop(context.currentTime + .06);
    }
    if (settings.clicks === "On") document.addEventListener("click", click, true);
    return () => document.removeEventListener("click", click, true);
  }, [settings.clicks]);

  function change(next: Preferences) {
    setSettings(next);
    apply(next);
    try { localStorage.setItem("simon-lcd", JSON.stringify(next)); } catch { /* Session only. */ }
  }

  return <>
    <Indicators />
    <button className="settings-key" aria-haspopup="dialog" aria-label="LCD settings" title="LCD settings" onClick={() => dialog.current?.showModal()}>
      <PixelIcon name="settings" />
    </button>
    <dialog className="settings-panel" ref={dialog} data-lenis-prevent="" aria-labelledby="lcd-title">
      <div className="panel-title">
        <h2 id="lcd-title">LCD settings</h2>
        <button aria-label="Close settings" onClick={() => dialog.current?.close()}><PixelIcon name="close" /></button>
      </div>
      {(Object.keys(choices) as (keyof Preferences)[]).map(key =>
        <div className="setting-row" role="group" aria-label={key} key={key}>
          <span>{{screen:"Screen", motion:"Waveform", clicks:"Key sounds"}[key]}</span>
          {choices[key].map(option => <button key={option} aria-pressed={settings[key]===option}
            onClick={() => change({...settings,[key]:option})}>{option}</button>)}
        </div>
      )}
      <button onClick={() => change(defaults)}>Reset</button>
    </dialog>
  </>;
}
