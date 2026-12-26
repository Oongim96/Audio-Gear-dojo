import { test } from "node:test";
import assert from "node:assert/strict";
import {
  response,
  axialMode,
  voltageLoss,
  sinadFromPercent,
} from "../src/measurements.js";

test("sample graph is aligned at 1 kHz and fits the displayed axes", () => {
  assert.deepEqual(
    response.find(([hz]) => hz === 1000),
    [1000, 0, 0],
  );
  let last = 0;
  for (const [hz, reference, sample] of response) {
    assert.ok(hz > last && hz >= 20 && hz <= 20000);
    assert.ok(
      [reference, sample, sample - reference].every((db) => Math.abs(db) <= 12),
    );
    last = hz;
  }
});

test("THD+N in percent is converted to a voltage ratio before taking dB", () => {
  assert.equal(sinadFromPercent(0.001), 100);
  assert.equal(sinadFromPercent(0.01), 80);
});

test("equal resistances halve voltage; the lower load loses more", () => {
  assert.equal(voltageLoss(0, 32), 0);
  assert.equal(voltageLoss(16, 16).toFixed(2), "-6.02");
  assert.ok(voltageLoss(4, 16) < voltageLoss(4, 64));
});

test("axial modes of a four metre room are harmonics of 42.875 Hz", () => {
  assert.deepEqual(
    [1, 2, 3].map((n) => axialMode(4, n)),
    [42.875, 85.75, 128.625],
  );
});
