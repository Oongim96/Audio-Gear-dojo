export const bands = [
  { name: "저음", hz: 100, cue: "아래에서 둥둥 울리는 베이스" },
  { name: "중음", hz: 1000, cue: "가운데서 또렷하게 들리는 건반 멜로디" },
  { name: "고음", hz: 6000, cue: "박자마다 짧게 찰랑이는 심벌 소리" },
];
export const flat = bands.map(() => 0);
export const musicSeconds = 6;
const q = 0.9;
const tau = 2 * Math.PI;

export function abxGains(band, answer, label) {
  const version = label === "X" ? answer : label;
  return flat.map((_, i) => (version === "B" && i === band ? 6 : 0));
}

// Web Audio's peaking biquad magnitude, so the graph also works before
// a play gesture creates the first AudioContext. Cascaded gains add in dB.
export function responseAt(hz, gains, rate) {
  const w = (tau * hz) / rate;
  return bands.reduce((db, band, i) => {
    const center = (tau * band.hz) / rate;
    const a2 = 10 ** (gains[i] / 20);
    const x = (Math.cos(w) - Math.cos(center)) ** 2;
    const y = ((Math.sin(w) * Math.sin(center)) / (2 * q)) ** 2;
    return db + 10 * Math.log10((x + y * a2) / (x + y / a2));
  }, 0);
}

// Two bars at 80 bpm. Each eighth note has a bass, a struck key and a
// metallic transient. Keep headroom for EQ and reuse the exact same take.
export function synthesize(rate) {
  const samples = new Float32Array(rate * musicSeconds);
  const bass = [110, 82.41, 87.31, 98, 110, 82.41, 98, 110];
  const keys = [
    659, 880, 988, 784, 698, 880, 784, 587, 659, 880, 988, 1175, 988, 784, 880,
    0,
  ];
  const step = musicSeconds / keys.length;
  for (let i = 0; i < samples.length; i++) {
    const time = i / rate;
    const n = Math.floor(time / step);
    const t = time - n * step;
    const beat = t + (n % 2) * step;
    const low = tau * bass[Math.floor(n / 2)] * beat;
    const bassEnvelope =
      Math.min(1, beat * 100, (2 * step - beat) * 50) * Math.exp(-2 * beat);
    const note = tau * keys[n] * t;
    const pluck = Math.sin(note) + 0.25 * Math.sin(2 * note);
    const hat =
      Math.sin(tau * 5189 * t) +
      Math.sin(tau * 6359 * t) +
      Math.sin(tau * 7177 * t);
    const attack = Math.min(1, t * 250);
    samples[i] =
      0.16 * Math.sin(low) * bassEnvelope +
      0.09 * pluck * attack * Math.min(1, (step - t) * 100) * Math.exp(-6 * t) +
      0.035 * hat * attack * Math.exp(-34 * t);
  }
  return samples;
}

export function createPlayer(context) {
  const master = context.createGain();
  master.gain.value = 0;
  master.connect(context.destination);
  // Identity in [-1, 1], bounded outside it, before the final volume cap.
  const ceiling = context.createWaveShaper();
  ceiling.curve = new Float32Array([-1, 1]);
  ceiling.connect(master);
  let music;
  let current;
  let request = 0;

  function volume(percent) {
    const level = 0.08 * Math.max(0, Math.min(1, percent / 100));
    master.gain.setTargetAtTime(level, context.currentTime, 0.01);
  }

  function stop() {
    request++;
    if (!current) return;
    const { source, envelope } = current;
    current = null;
    const now = context.currentTime;
    if (envelope.gain.cancelAndHoldAtTime)
      envelope.gain.cancelAndHoldAtTime(now);
    else envelope.gain.cancelScheduledValues(now);
    envelope.gain.setTargetAtTime(0, now, 0.004);
    source.stop(now + 0.025);
  }

  async function play({ hz, seconds, gains, live }, onEnd) {
    stop();
    const id = request;
    if (context.state !== "running") {
      try {
        await context.resume();
      } catch (error) {
        // A stopped or unmounted request must not cancel a newer sound.
        if (id !== request) return false;
        throw error;
      }
    }
    if (id !== request) return false;
    if (context.state !== "running") throw new Error("Audio unavailable");

    const source = hz
      ? context.createOscillator()
      : context.createBufferSource();
    if (hz) {
      source.frequency.value = hz;
    } else {
      if (!music) {
        const data = synthesize(context.sampleRate);
        music = context.createBuffer(1, data.length, context.sampleRate);
        music.copyToChannel(data, 0);
      }
      source.buffer = music;
    }
    let output = source;
    const filters = gains?.map((gain, i) => {
      const filter = context.createBiquadFilter();
      filter.type = "peaking";
      filter.frequency.value = bands[i].hz;
      filter.Q.value = q;
      filter.gain.value = gain;
      output.connect(filter);
      output = filter;
      return filter;
    });
    const envelope = context.createGain();
    output.connect(envelope);
    envelope.connect(ceiling);
    const now = context.currentTime;
    const level = hz ? 0.16 : 1;
    envelope.gain.setValueAtTime(0, now);
    envelope.gain.linearRampToValueAtTime(level, now + 0.025);
    envelope.gain.setValueAtTime(level, now + seconds - 0.04);
    envelope.gain.linearRampToValueAtTime(0, now + seconds);
    source.onended = () => {
      source.disconnect();
      filters?.forEach((filter) => filter.disconnect());
      envelope.disconnect();
      if (id !== request) return;
      current = null;
      onEnd();
    };
    source.start(now);
    source.stop(now + seconds);
    current = { source, envelope, filters: live ? filters : null };
    return true;
  }

  function adjust(gains) {
    current?.filters?.forEach((filter, i) =>
      filter.gain.setTargetAtTime(gains[i], context.currentTime, 0.015),
    );
  }

  return {
    play,
    stop,
    adjust,
    volume,
    close() {
      stop();
      return context.close();
    },
  };
}
