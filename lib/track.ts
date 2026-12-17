export type DeckTrack = {
  name: string;
  buffer: AudioBuffer;
  bpm: number | null;
  peaks: number[];
  demo: boolean;
};

// Compare the spacing of energy attacks, using 5 ms frames for tempo resolution.
function estimateTempo(buffer: AudioBuffer) {
  const data = buffer.getChannelData(0);
  const frames = Math.floor(Math.min(buffer.duration, 90) * 200);
  const attacks = new Float32Array(frames);
  let previous = 0;
  let power = 0;
  for (let frame = 0; frame < frames; frame++) {
    const end = Math.floor((frame + 1) * buffer.sampleRate / 200);
    let energy = 0;
    for (let i = Math.floor(frame * buffer.sampleRate / 200); i < end; i++) {
      energy += data[i] * data[i];
    }
    energy = Math.sqrt(energy);
    attacks[frame] = Math.max(0, energy - previous);
    previous = energy;
    power += attacks[frame] ** 2;
  }
  if (frames < 400 || !power) return null;
  let best = 0;
  let bpm = null;
  for (let candidate = 70; candidate <= 180; candidate++) {
    const period = 12000 / candidate;
    let score = 0;
    for (let beat = 1; beat <= 4; beat++) {
      const lag = Math.round(period * beat);
      for (let i = lag + 1; i < frames; i++) {
        score += attacks[i] * (attacks[i-lag] + .5 * (attacks[i-lag-1] + (attacks[i-lag+1] || 0))) / beat;
      }
    }
    if (score > best) {
      best = score;
      bpm = candidate;
    }
  }
  return best > power * .12 ? bpm : null;
}

export function describeTrack(name: string, buffer: AudioBuffer, demo = false): DeckTrack {
  const peaks = Array<number>(240).fill(0);
  for (let channel = 0; channel < buffer.numberOfChannels; channel++) {
    const data = buffer.getChannelData(channel);
    const stride = Math.max(1, Math.floor(data.length / 300000));
    for (let i = 0; i < data.length; i += stride) {
      const bin = Math.floor(i * peaks.length / data.length);
      peaks[bin] = Math.max(peaks[bin], Math.abs(data[i]));
    }
  }
  const max = Math.max(.001, ...peaks);
  return { name, buffer, demo, bpm: demo ? 120 : estimateTempo(buffer), peaks: peaks.map(n => n/max) };
}
