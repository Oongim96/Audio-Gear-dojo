import { test } from "node:test";
import assert from "node:assert/strict";
import { requiredOutput, glossary, setups } from "../src/audio.js";
import { advancedStart, chapters } from "../src/course.js";
import { categories } from "../src/gear.js";

const example = { ohms: 32, sensitivity: 90, peak: 100, unit: "mW" };
function near(actual, expected) {
  assert.ok(Math.abs(actual - expected) < 1e-6, `${actual} vs ${expected}`);
}

test("32 Ω planar example matches chapter 3", () => {
  const { volts, milliamps, milliwatts } = requiredOutput(example);
  near(milliwatts, 10);
  near(volts, 0.565685425);
  near(milliamps, 17.67766953);
});

test("a 10 dB change in peak or sensitivity changes power tenfold", () => {
  for (const peak of [80, 90, 100]) {
    const low = requiredOutput({ ...example, peak });
    const high = requiredOutput({ ...example, peak, sensitivity: 100 });
    near(low.milliwatts, 10 ** ((peak - 90) / 10));
    near(low.milliwatts, high.milliwatts * 10);
  }
});

test("at the same 1 mW, higher impedance trades current for voltage", () => {
  let previous;
  for (const ohms of [16, 32, 80, 300]) {
    const result = requiredOutput({ ...example, peak: 90, ohms });
    near(result.milliwatts, 1);
    near(result.volts * result.milliamps, 1);
    if (previous) {
      assert.ok(result.volts > previous.volts);
      assert.ok(result.milliamps < previous.milliamps);
    }
    previous = result;
  }
});

test("sensitivity referenced to 1 V uses a voltage ratio", () => {
  const result = requiredOutput({
    ohms: "300",
    sensitivity: "103",
    unit: "V",
    peak: "103",
  });
  near(result.volts, 1);
  near(result.milliamps, 1000 / 300);
  near(result.milliwatts, 1000 / 300);
  near(requiredOutput({ ...example, unit: "V", peak: 110 }).volts, 10);
});

test("converted sensitivity yields the same results with both references", () => {
  for (const ohms of [16, 32, 80, 300, 600]) {
    const sensitivity = example.sensitivity + 10 * Math.log10(1000 / ohms);
    const a = requiredOutput({ ...example, ohms });
    const b = requiredOutput({ ...example, ohms, sensitivity, unit: "V" });
    for (const key in a) near(a[key], b[key]);
  }
});

test("incomplete, invalid or out-of-range input never displays an output estimate", () => {
  for (const fields of [
    { ohms: 0 },
    { sensitivity: "" },
    { peak: "a" },
    { peak: 116 },
    { ohms: -32 },
    { ohms: Infinity },
    { sensitivity: 151 },
  ]) {
    assert.equal(requiredOutput({ ...example, ...fields }), null);
  }
});

test("every chapter and lesson has material, a signal flow and a complete quiz", () => {
  assert.equal(advancedStart, 6);
  assert.equal(chapters.length, 12);
  assert.equal(
    chapters[5].lessons[3].title,
    "내게 필요한 시스템을 직접 골라 봐요",
  );
  for (const chapter of chapters) {
    assert.equal(chapter.lessons.length, 4);
    for (const lesson of chapter.lessons) {
      assert.ok(
        lesson.title &&
          lesson.lead &&
          lesson.tip &&
          lesson.question &&
          lesson.explanation,
      );
      assert.ok(lesson.flow.length >= 2);
      assert.ok(lesson.steps.length >= 3);
      if (lesson.detail) {
        assert.equal(lesson.detail.length, 2);
        assert.ok(lesson.detail.every(Boolean));
      }
      assert.ok(lesson.steps.every(([title, body]) => title && body));
      assert.equal(new Set(lesson.choices).size, 3);
      assert.ok(lesson.choices[lesson.answer]);
    }
  }
  assert.equal(setups.length, 5);
  assert.equal(glossary.length, 65);
  assert.equal(new Set(glossary.map(([term]) => term)).size, glossary.length);
});

test("each equipment category lists three distinct ranked picks per tier with tradeoffs", () => {
  assert.equal(categories.length, 8);
  for (const category of categories) {
    assert.equal(category.tiers.length, 3);
    assert.ok(category.criterion);
    for (const tier of category.tiers) {
      assert.ok(tier.budget);
      assert.equal(new Set(tier.picks.map((p) => p.model)).size, 3);
      for (const { brand, model, why, caution } of tier.picks) {
        assert.ok(category.brands.includes(brand), brand);
        assert.ok(model && why && caution);
      }
    }
  }
});
