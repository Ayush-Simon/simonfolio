import { deckNames, speed } from "./deck-controls";

// Two bars at 120 BPM. The loops share a transport so either can enter on beat.
export function makeLoop(side: number) {
  const rate = 44100;
  const buffer = new AudioBuffer({numberOfChannels: 1, length: rate * 4, sampleRate: rate});
  const data = buffer.getChannelData(0);
  const notes = [220, 329.63, 440, 523.25, 392, 329.63, 293.66, 261.63];
  const tau = Math.PI * 2;
  for (let i = 0; i < data.length; i++) {
    const time = i / rate;
    const beat = time % .5;
    const step = time % .25;
    const note = notes[Math.floor(time * 4) % notes.length];
    const envelope = Math.min(1, step * 200, (.25 - step) * 100);
    if (side === 0) {
      const kick = Math.sin(tau * (49 * beat + 2.8 * (1 - Math.exp(-beat * 40)))) * Math.exp(-beat * 13);
      const bass = Math.sin(tau * note / 4 * step) * envelope * Math.exp(-step * 6);
      data[i] = .58 * kick + .34 * bass;
    } else {
      const hat = (Math.random() - .5) * Math.exp(-step * 65);
      const phase = tau * note * step;
      const bell = (Math.sin(phase) + .25 * Math.sin(phase * 2)) * envelope * Math.exp(-step * 10);
      data[i] = .24 * hat + .42 * bell;
    }
  }
  return buffer;
}

export let analyser: AnalyserNode | undefined;

export function createMixer(buffers: AudioBuffer[]) {
  const context = new AudioContext();
  const output = context.createGain();
  const meter = context.createAnalyser();
  meter.fftSize = 2048;
  output.connect(meter).connect(context.destination);
  analyser = meter;
  const delay = context.createDelay();
  const feedback = context.createGain();
  const echo = context.createGain();
  const tone = context.createBiquadFilter();
  tone.type = "highshelf";
  tone.frequency.value = 1800;
  tone.connect(output);
  tone.connect(delay).connect(feedback).connect(delay);
  delay.connect(echo).connect(output);

  function smooth(parameter: AudioParam, value: number) {
    parameter.setTargetAtTime(value, context.currentTime, .012);
  }

  const channels = deckNames.map((side, index) => {
    let buffer = buffers[index];
    const gain = context.createGain();
    gain.gain.value = 0;
    const high = context.createBiquadFilter();
    const mid = context.createBiquadFilter();
    const low = context.createBiquadFilter();
    const filter = context.createBiquadFilter();
    high.type = "highshelf";
    high.frequency.value = 2200;
    mid.type = "peaking";
    mid.frequency.value = 600;
    low.type = "lowshelf";
    low.frequency.value = 160;
    high.connect(mid).connect(low).connect(filter).connect(gain).connect(tone);

    let offset = 0;
    let since = context.currentTime;
    let rate = 1;
    let scratching = false;
    let enabled = false;
    let level = 0;
    let source: AudioBufferSourceNode | undefined;
    const wrap = (position: number) => ((position % buffer.duration) + buffer.duration) % buffer.duration;

    function position() {
      return wrap(offset + (!source || scratching ? 0 : Math.max(0, context.currentTime - since) * rate));
    }

    function play(at: number, when = context.currentTime) {
      source?.stop();
      since = when;
      offset = wrap(at);
      source = context.createBufferSource();
      source.buffer = buffer;
      source.loop = true;
      source.playbackRate.value = rate;
      source.connect(high);
      source.start(when, offset);
    }
    function pause() {
      offset = position();
      source?.stop();
      source = undefined;
    }

    return {
      position,
      load(next: AudioBuffer) {
        pause();
        scratching = false;
        enabled = false;
        offset = 0;
        buffer = next;
        smooth(gain.gain, 0);
      },
      mix(values: Record<string, number>, on: boolean, blend: number) {
        const knob = (name: string) => values[side + " " + name];
        if (!scratching && on !== enabled) {
          if (on) play(offset);
          else pause();
        }
        enabled = on;
        level = blend * knob("Trim") / 50 * knob("Level") / 80;
        smooth(gain.gain, enabled || scratching ? level : 0);
        smooth(high.gain, (knob("High") - 50) * .24);
        smooth(mid.gain, (knob("Mid") - 50) * .24);
        smooth(low.gain, (knob("Low") - 50) * .24);
        const cutoff = knob("Filter");
        filter.type = cutoff <= 50 ? "lowpass" : "highpass";
        smooth(filter.frequency, cutoff <= 50 ? 65 * 320 ** (cutoff / 50) : 20 * 250 ** ((cutoff-50) / 50));
        const next = speed(knob("Tempo"));
        if (rate !== next) {
          offset = position();
          since = context.currentTime;
          rate = next;
          if (source) source.playbackRate.value = rate;
        }
      },
      seek(seconds: number) {
        if (scratching) return;
        if (enabled) play(seconds);
        else offset = wrap(seconds);
      },
      scratch(delta: number, elapsed: number) {
        if (!scratching) {
          offset = position();
          scratching = true;
          source?.stop();
          source = undefined;
          smooth(gain.gain, level);
        }
        if (!delta) return;
        // Overlap short, tapered slices so a stationary hand is silent.
        const now = context.currentTime;
        const grain = context.createBufferSource();
        const window = context.createGain();
        // Reverse only the short slice under the jog wheel, even for long stereo tracks.
        if (delta < 0) {
          const length = Math.ceil(buffer.sampleRate * .17);
          const reverse = context.createBuffer(buffer.numberOfChannels, length, buffer.sampleRate);
          const end = Math.floor(offset * buffer.sampleRate);
          for (let channel = 0; channel < buffer.numberOfChannels; channel++) {
            const input = buffer.getChannelData(channel);
            const output = reverse.getChannelData(channel);
            for (let i = 0; i < length; i++) output[i] = input[(end - i % input.length + input.length) % input.length];
          }
          grain.buffer = reverse;
        } else grain.buffer = buffer;
        grain.playbackRate.value = Math.min(4, Math.max(.15, Math.abs(delta) / elapsed));
        window.gain.setValueAtTime(0, now);
        window.gain.linearRampToValueAtTime(.55, now + .004);
        window.gain.linearRampToValueAtTime(0, now + .04);
        grain.loop = true;
        grain.connect(window).connect(high);
        grain.start(now, delta < 0 ? 0 : offset);
        grain.stop(now + .041);
        offset = wrap(offset + delta);
      },
      release() {
        if (!scratching) return;
        scratching = false;
        smooth(gain.gain, enabled ? level : 0);
        if (enabled) play(offset);
      },
    };
  });
  return {
    channels,
    async resume() { await context.resume(); },
    mix(active: boolean[], values: Record<string, number>) {
      smooth(output.gain, values.Volume / 100);
      smooth(tone.gain, (values.Tone - 50) * .24);
      smooth(delay.delayTime, .05 + values.Time * .004);
      smooth(feedback.gain, values.Feedback * .007);
      smooth(echo.gain, values.Echo * .008);
      const angle = values.Crossfade / 100 * Math.PI / 2;
      channels.forEach((channel, i) => channel.mix(values, active[i], i ? Math.sin(angle) : Math.cos(angle)));
    },
    close() {
      if (analyser === meter) analyser = undefined;
      void context.close();
    },
  };
}
