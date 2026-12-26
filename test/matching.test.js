import { test } from "node:test";
import assert from "node:assert/strict";
import { estimate, headphones, outputs } from "../src/matching.js";

const he32 = headphones.find(
  (h) => h.name === "HIFIMAN HE400se" && h.ohms === 32,
);
const he25 = headphones.find(
  (h) => h.name === "HIFIMAN HE400se" && h.ohms === 25,
);
const hd650 = headphones.find((h) => h.name === "Sennheiser HD 650");
const { direct, ka11, k7 } = outputs;

test("HE400se manuals differ in load; both use an explicit 1 mW assumption", () => {
  for (const model of [he32, he25]) {
    assert.equal(model.assumed, true);
    assert.equal(model.unit, "mW");
    assert.equal(model.sensitivity, 91);
  }
  assert.notEqual(he32.source, he25.source);
  const a = estimate(he32, ka11, 100);
  const b = estimate(he25, ka11, 100);
  assert.equal(a.required.milliwatts.toFixed(3), "7.943");
  assert.equal(a.required.volts.toFixed(3), "0.504");
  assert.equal(a.required.milliamps.toFixed(2), "15.76");
  assert.equal(b.required.milliwatts.toFixed(3), "7.943");
  assert.equal(b.required.milliamps.toFixed(2), "17.83");
  assert.equal(a.rating, 200);
  assert.equal(a.meetsPeak, true);
  // Do not reuse another load's rating, even with a stale direct input.
  assert.equal(estimate(he25, ka11, 100, "100").meetsPeak, null);
  assert.equal(estimate(he25, k7, 100).meetsPeak, null);
});

test("HD 650 uses a voltage reference and the 300 Ω single-ended K7 rating", () => {
  const result = estimate(hd650, k7, 103);
  assert.equal(result.required.volts, 1);
  assert.equal(result.rating, 140);
  assert.equal(result.meetsPeak, true);
  assert.equal(estimate(he32, k7, 100).rating, 1220);
  assert.equal(estimate(hd650, ka11, 103).meetsPeak, null);
});

test("direct connection compares only valid same-load input at the selected peak", () => {
  for (const power of ["", "0", "-3", "not a number", Infinity])
    assert.equal(estimate(he32, direct, 100, power).meetsPeak, null);
  assert.equal(estimate(he32, direct, 91, "1").meetsPeak, true);
  assert.equal(estimate(he32, direct, 100, "8").meetsPeak, true);
  assert.equal(estimate(he32, direct, 105, "8").meetsPeak, false);
  assert.equal(estimate(he32, direct, 116), null);
});

test("estimate includes only purchased gear and the correct adapter direction", () => {
  assert.deepEqual(estimate(he32, direct, 100).total, he32.price);
  assert.deepEqual(estimate(he32, ka11, 100).total, [13, 21]);
  assert.deepEqual(estimate(hd650, k7, 100).total, [62, 90]);
  assert.match(estimate(he32, k7, 100).cable, /3\.5 → 6\.35/);
  assert.match(estimate(hd650, direct, 100).cable, /6\.35 → 3\.5/);
  assert.doesNotMatch(estimate(hd650, k7, 100).cable, /젠더/);
});

test("each selectable headphone has a sourced specification and working default", () => {
  for (const model of headphones) {
    const output = outputs[model.initial];
    assert.match(model.source, /^https:\/\//);
    assert.ok(["V", "mW"].includes(model.unit));
    assert.ok(estimate(model, output, 100)?.required.volts > 0);
    if (output.ratings) {
      assert.match(output.source, /^https:\/\//);
      assert.equal(estimate(model, output, 105).meetsPeak, true);
    }
  }
});
