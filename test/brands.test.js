import { test } from "node:test";
import assert from "node:assert/strict";
import { brands, brandCategories, filterBrands } from "../src/brands.js";
import { categories } from "../src/gear.js";

test("the directory preserves each unique brand and its original route index", () => {
  const names = new Set(categories.flatMap((category) => category.brands));
  assert.equal(brands.length, 133);
  assert.deepEqual(
    brands.map((brand) => brand.name),
    [...names],
  );
  for (const category of categories) {
    assert.ok(brandCategories.includes(category.name));
    const matches = filterBrands("", category.name);
    assert.deepEqual(
      new Set(matches.map((b) => b.name)),
      new Set(category.brands),
    );
    for (const brand of matches) assert.equal(brands[brand.index], brand);
  }
});

test("every recommendation points to the matching category, tier and pick", () => {
  const links = new Set();
  for (const brand of brands) {
    for (const pick of brand.picks) {
      const [page, c, t, p] = pick.link.split("/");
      assert.equal(page, "gear");
      const category = categories[c];
      const tier = category.tiers[t];
      assert.equal(category.name, pick.category);
      assert.equal(tier.name, pick.tier);
      assert.equal(tier.picks[p].brand, brand.name);
      assert.equal(tier.picks[p].model, pick.model);
      assert.ok(!links.has(pick.link));
      links.add(pick.link);
    }
  }
  const picks = categories.flatMap((c) => c.tiers.flatMap((t) => t.picks));
  assert.equal(links.size, picks.length);
});

test("profiles cover every equipment group with context, sources and three models", () => {
  const profiles = brands.filter((brand) => brand.lineup);
  assert.ok(profiles.length >= 25);
  for (const category of brandCategories) {
    assert.ok(
      filterBrands("", category).some((b) => b.lineup),
      category,
    );
  }
  for (const { alias, topic, url, story, feature, lineup } of profiles) {
    assert.ok(alias && topic && story && feature);
    assert.equal(new URL(url).protocol, "https:");
    assert.equal(lineup.length, 3);
    assert.equal(new Set(lineup.map(([model]) => model)).size, 3);
    assert.ok(lineup.every(([model, description]) => model && description));
  }
});

test("search combines Korean names, model numbers, history and category filters", () => {
  const names = (text, category) =>
    filterBrands(text, category).map((item) => item.name);
  assert.deepEqual(names(" 젠하이저 hd600 ", "헤드폰"), ["Sennheiser"]);
  assert.deepEqual(names("Audio Technica"), ["Audio-Technica"]);
  assert.deepEqual(names("SHP 9500"), ["Philips"]);
  assert.deepEqual(names("워크맨", "소스기기"), ["Sony"]);
  assert.deepEqual(names("ak100", "소스기기"), ["Astell&Kern"]);
  assert.deepEqual(names("아리아2", "이어폰"), ["MOONDROP"]);
  assert.deepEqual(names("문리버3", "DAC·앰프 일체형"), ["MOONDROP"]);
  assert.deepEqual(names("770 100주년", "헤드폰"), ["Beyerdynamic"]);
  assert.deepEqual(names("젠하이저", "액티브 스피커"), []);
  assert.deepEqual(filterBrands("  "), brands);
});
