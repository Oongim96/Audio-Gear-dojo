import { test } from "node:test";
import assert from "node:assert/strict";
import {
  abxGains,
  bands,
  createPlayer,
  flat,
  musicSeconds,
  responseAt,
  synthesize,
} from "../src/listening.js";

test("the EQ curve is flat at reset and tracks boosts and cuts at each center", () => {
  for (const rate of [44100, 48000]) {
    for (const hz of [20, 500, 3000, 20000]) {
      assert.equal(responseAt(hz, flat, rate), 0);
    }
    bands.forEach(({ hz }, i) => {
      for (const db of [-6, 3, 6]) {
        const actual = responseAt(hz, flat.with(i, db), rate);
        assert.ok(Math.abs(actual - db) < 1e-6);
      }
    });
  }
});

test("each ABX round changes only the target band and X matches its assigned reference", () => {
  for (const answer of ["A", "B"]) {
    bands.forEach((_, i) => {
      assert.deepEqual(abxGains(i, answer, "A"), flat);
      assert.deepEqual(abxGains(i, answer, "B"), flat.with(i, 6));
      assert.deepEqual(abxGains(i, answer, "X"), abxGains(i, answer, answer));
    });
  }
});

test("the music is repeatable and leaves headroom for EQ", () => {
  const data = synthesize(44100);
  assert.equal(data.length, 44100 * musicSeconds);
  assert.deepEqual(data, synthesize(44100));
  const peak = data.reduce((max, sample) => Math.max(max, Math.abs(sample)), 0);
  assert.ok(peak > 0 && peak < 0.4);
});

// A small Web Audio stand-in records the scheduled operations, not real sound.
function audioContext() {
  const node = () => ({ connect() {}, disconnect() {} });
  const param = () => ({
    setTargetAtTime(value) {
      this.target = value;
    },
    setValueAtTime() {},
    linearRampToValueAtTime() {},
    cancelScheduledValues() {},
  });
  return {
    state: "running",
    currentTime: 2,
    sampleRate: 16000,
    filters: [],
    sources: [],
    createWaveShaper: node,
    createGain() {
      const gain = param();
      this.master ??= gain;
      return { ...node(), gain };
    },
    createBuffer() {
      return { copyToChannel() {} };
    },
    createBufferSource() {
      const source = {
        ...node(),
        start() {},
        stop(time) {
          this.end = time;
        },
      };
      this.sources.push(source);
      return source;
    },
    createBiquadFilter() {
      const filter = { ...node(), frequency: {}, Q: {}, gain: param() };
      this.filters.push(filter);
      return filter;
    },
    close() {
      this.state = "closed";
    },
  };
}

test("playback caps volume, auto-stops, and isolates ABX from live EQ changes", async () => {
  const context = audioContext();
  const player = createPlayer(context);
  assert.equal(context.master.value, 0);
  player.volume(500);
  assert.equal(context.master.target, 0.08);
  player.volume(-1);
  assert.equal(context.master.target, 0);

  let ended = 0;
  const onEnd = () => ended++;
  await player.play({ seconds: 6, gains: flat, live: true }, onEnd);
  const first = context.sources[0];
  assert.equal(first.end, 8);
  player.adjust([2, 3, 4]);
  assert.deepEqual(
    context.filters.map((f) => f.gain.target),
    [2, 3, 4],
  );
  await player.play({ seconds: 3, gains: flat }, onEnd);
  const second = context.sources[1];
  assert.equal(second.buffer, first.buffer);
  assert.equal(second.end, 5);
  assert.ok(first.end <= context.currentTime + 0.03);
  first.onended();
  assert.equal(ended, 0);
  player.adjust([6, 6, 6]);
  assert.ok(context.filters.slice(3).every((f) => f.gain.target === undefined));
  second.onended();
  assert.equal(ended, 1);
  player.close();
  assert.equal(context.state, "closed");
});

test("a pending audio resume cannot start a sound after stop", async () => {
  const context = audioContext();
  context.state = "suspended";
  context.resume = async () => {
    context.state = "running";
  };
  const player = createPlayer(context);
  const pending = player.play({ seconds: 3, gains: flat }, assert.fail);
  player.stop();
  assert.equal(await pending, false);
  assert.equal(context.sources.length, 0);
});
