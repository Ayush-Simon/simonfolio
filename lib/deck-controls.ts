export const deckNames = ["A", "B"] as const;
export const channelKnobs = ["Trim", "High", "Mid", "Low", "Filter"] as const;
export const masterKnobs = [
  { name: "Volume", x: 0, z: -11.35, initial: 55 },
  { name: "Echo", x: 6.55, z: -2.9, initial: 0 },
  { name: "Time", x: -6.55, z: -8.2, initial: 50 },
  { name: "Feedback", x: -6.55, z: -5.6, initial: 25 },
  { name: "Tone", x: -6.55, z: -3, initial: 50 },
];

export const initialMix: Record<string, number> = { Crossfade: 50 };
for (const { name, initial } of masterKnobs) initialMix[name] = initial;
for (const side of deckNames) {
  for (const name of [...channelKnobs, "Tempo", "Level"]) {
    initialMix[side + " " + name] = name === "Level" ? 80 : 50;
  }
}

export function speed(value: number) {
  return 1 + (value - 50) / 250;
}

export function readout(name: string, value: number, bpm: number | null = 120) {
  if (name.endsWith("Tempo")) return bpm ? Math.round(bpm * speed(value)) + " BPM" : Math.round(speed(value)*100) + "%";
  if (name === "Crossfade") return `A ${100-value} / B ${value}`;
  if (/ (High|Mid|Low)$/.test(name)) return ((value-50) * .24).toFixed(1) + " dB";
  if (name === "Time") return Math.round(50 + value * 4) + " ms";
  return value + "%";
}
