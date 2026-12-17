"use client";

import { useEffect, useId, useState } from "react";
import { site } from "@/content/site";

const hour = 3600000;
const day = 24 * hour;
// Count past midnight so the overnight shift belongs to the day it starts.
const shifts = [[11, 16], [20, 26]];

function schedule(now: number) {
  const indiaTime = now + site.sky.utcOffsetMin * 60000;
  const indiaMidnight = Math.floor((indiaTime - 2 * hour) / day) * day;
  const current = (indiaTime - indiaMidnight) / hour;
  const available = shifts.some(([start, end]) => current >= start && current < end);
  const next = current < 11 ? "11 AM" : "8 PM";
  const midnight = indiaMidnight - site.sky.utcOffsetMin * 60000;
  const clock = new Intl.DateTimeFormat(undefined, {
    weekday: "short", hour: "numeric", minute: "2-digit",
  });
  return {
    available,
    label: available ? "Available for work" : `Back at ${next} IST`,
    zone: clock.resolvedOptions().timeZone.replaceAll("_", " "),
    hours: shifts.map(([start, end]) =>
      clock.formatRange(midnight + start * hour, midnight + end * hour)
    ),
  };
}

export default function WorkStatus() {
  const [status, setStatus] = useState<ReturnType<typeof schedule> | null>(null);
  const [open, setOpen] = useState(false);
  const tooltip = useId();

  useEffect(() => {
    let timer: number;
    function update() {
      window.clearTimeout(timer);
      const now = Date.now();
      setStatus(schedule(now));
      timer = window.setTimeout(update, 60000 - now % 60000);
    }
    update();
    document.addEventListener("visibilitychange", update);
    window.addEventListener("pageshow", update);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", update);
      window.removeEventListener("pageshow", update);
    };
  }, []);

  return (
    <span className="work-hours"
      onPointerEnter={event => { if (event.pointerType === "mouse") setOpen(true); }}
      onPointerLeave={event => { if (event.pointerType === "mouse") setOpen(false); }}
      onKeyDown={event => { if (event.key === "Escape") setOpen(false); }}>
      <button type="button" className="role-status" data-available={status?.available}
        aria-describedby={tooltip} aria-expanded={open}
        onFocus={event => { if (event.target.matches(":focus-visible")) setOpen(true); }}
        onBlur={() => setOpen(false)}
        onClick={event => {
          event.currentTarget.focus({preventScroll:true});
          setOpen(true);
        }}>
        {status?.label ?? "Open to remote editing work"}
      </button>
      {status && open && <span id={tooltip} role="tooltip" className="local-hours">
        <b>Your time · {status.zone}</b>
        {status.hours.map(range => <span key={range}>{range}</span>)}
      </span>}
    </span>
  );
}
