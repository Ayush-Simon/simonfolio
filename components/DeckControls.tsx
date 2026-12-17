import { useRef, useState, type PointerEvent } from "react";
import { initialMix, readout, speed } from "@/lib/deck-controls";
import PixelIcon from "./PixelIcon";

type Point = { x: number; z: number };
function place({ x, z }: Point) {
  return { left: x * 20, top: z * 20 };
}

// Convert a screen-space drag back into the controller's local coordinates.
function local(event: PointerEvent, dx: number, dy: number) {
  const surface = event.currentTarget.closest(".deck-surface")!;
  const matrix = new DOMMatrix(getComputedStyle(surface).transform).inverse();
  return new DOMPoint(dx, dy, 0, 0).matrixTransform(matrix);
}

type ControlProps = Point & {
  name: string;
  value: number;
  bpm?: number | null;
  kind?: "knob" | "vertical" | "horizontal";
  update: (name: string, value: number) => void;
};

export function Control({x,z,name,value,bpm,kind = "knob",update}: ControlProps) {
  const drag = useRef<{x:number; y:number; value:number} | null>(null);
  function set(next: number) {
    update(name, Math.round(Math.max(0, Math.min(100, next))));
  }
  const transform = kind === "knob" ? `rotate(${(value-50)*2.7}deg)`
    : kind === "horizontal" ? `translateX(${(value-50)*1.2}px)` : `translateY(${(50-value)*.94}px)`;
  return <button type="button" role="slider" aria-label={name} aria-valuemin={0} aria-valuemax={100}
    aria-valuenow={value} aria-valuetext={readout(name,value,bpm)} aria-orientation={kind === "horizontal" ? "horizontal" : "vertical"}
    className={`deck-control ${kind}`} style={place({x,z})}
    onPointerDown={event => {
      if (event.button !== 0 || drag.current) return;
      event.currentTarget.setPointerCapture(event.pointerId);
      drag.current = {x:event.clientX, y:event.clientY, value};
      update(name,value);
    }}
    onPointerMove={event => {
      const start = drag.current;
      if (!start || !event.currentTarget.hasPointerCapture(event.pointerId)) return;
      const dx = event.clientX - start.x;
      const dy = event.clientY - start.y;
      const point = local(event,dx,dy);
      const delta = kind === "knob" ? (dx-dy)*.65 : kind === "vertical" ? -point.y/.94 : point.x/1.2;
      set(start.value + delta);
    }}
    onLostPointerCapture={() => { drag.current = null; }}
    onDoubleClick={() => set(initialMix[name])}
    onKeyDown={event => {
      const keys: Record<string,number> = {
        ArrowUp:value+2, ArrowRight:value+2, ArrowDown:value-2, ArrowLeft:value-2,
        Home:0, End:100, Enter:initialMix[name],
      };
      if (Object.hasOwn(keys,event.key)) {
        event.preventDefault();
        set(keys[event.key]);
      }
    }}>
    <i style={{transform}} />
  </button>;
}

type JogProps = {
  side: string;
  x: number;
  playing: boolean;
  tempo: number;
  toggle: () => void;
  scratch: (delta: number, elapsed: number) => void;
  release: () => void;
};

export function Jog({side,x,playing,tempo,toggle,scratch,release}: JogProps) {
  const drag = useRef<{x:number; y:number; angle:number; time:number; center:boolean} | null>(null);
  const dragged = useRef(false);
  const [rotation,setRotation] = useState(0);
  const [held,setHeld] = useState(false);
  function angle(event: PointerEvent) {
    const box = event.currentTarget.getBoundingClientRect();
    const point = local(event,event.clientX-box.left-box.width/2,event.clientY-box.top-box.height/2);
    return Math.atan2(point.y,point.x);
  }
  return <button className="jog" aria-label={`Deck ${side}`} aria-pressed={playing} style={place({x,z:-2.8})}
    onPointerDown={event => {
      if (event.button !== 0 || drag.current) return;
      event.currentTarget.setPointerCapture(event.pointerId);
      dragged.current = false;
      const box = event.currentTarget.getBoundingClientRect();
      const radius = Math.hypot(event.clientX-box.left-box.width/2,event.clientY-box.top-box.height/2);
      drag.current = {x:event.clientX, y:event.clientY, angle:angle(event), time:event.timeStamp, center:radius < box.width*.18};
    }}
    onPointerMove={event => {
      const start = drag.current;
      if (!start || !event.currentTarget.hasPointerCapture(event.pointerId)) return;
      if (!dragged.current && Math.hypot(event.clientX-start.x,event.clientY-start.y) < 4) return;
      const next = angle(event);
      const diff = next-start.angle;
      // At the spindle the angle is undefined. Use straight swipes there.
      const arc = start.center
        ? (event.clientX-start.x - (event.clientY-start.y)) * Math.PI / event.currentTarget.getBoundingClientRect().width
        : Math.atan2(Math.sin(diff),Math.cos(diff));
      start.x = event.clientX;
      start.y = event.clientY;
      setHeld(true);
      setRotation(old => old + arc);
      scratch(arc/Math.PI, Math.max(.008,(event.timeStamp-start.time)/1000));
      dragged.current = true;
      start.angle = next;
      start.time = event.timeStamp;
    }}
    onLostPointerCapture={() => {
      if (dragged.current) release();
      drag.current = null;
      setHeld(false);
    }}
    onClick={event => { if (!event.detail || !dragged.current) toggle(); }}>
    <span className="platter" style={{transform:`rotate(${rotation}rad)`}}>
      <i style={{animationDuration: 2/speed(tempo)+"s", animationPlayState: playing && !held ? "running" : "paused"}} />
    </span>
    {playing ? <span aria-hidden="true">■</span> : <PixelIcon name="play" />}
  </button>;
}
