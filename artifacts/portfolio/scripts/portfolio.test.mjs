import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
test("every responsive image points to a real WebP with accurate srcset dimensions", async () => {
  const manifest = JSON.parse(
    await fs.readFile(path.join(root, "src/assets/images.json"), "utf8"),
  );
  assert.ok(Object.keys(manifest).length > 0);
  for (const [source, variants] of Object.entries(manifest)) {
    assert.ok(variants.length, source);
    let previousWidth = 0;
    for (const variant of variants) {
      assert.match(variant.src, /^\/images\/[a-f0-9]{12}-\d+\.webp$/);
      const bytes = await fs.readFile(path.join(root, "public", variant.src));
      const metadata = await sharp(bytes).metadata();
      assert.equal(metadata.format, "webp", source);
      assert.equal(metadata.width, variant.width, source);
      assert.equal(metadata.height, variant.height, source);
      assert.ok(variant.width >= previousWidth, source);
      previousWidth = variant.width;
    }
  }
});

test("self-hosted fonts exist and the document remains zoomable and crawlable", async () => {
  const css = await fs.readFile(path.join(root, "src/fonts.css"), "utf8");
  const urls = [...css.matchAll(/url\(([^)]+)\)/g)].map((match) => match[1]);
  assert.ok(urls.length > 0);
  for (const url of urls) {
    assert.match(url, /^\/fonts\/[a-f0-9]{12}\.woff2$/);
    const bytes = await fs.readFile(path.join(root, "public", url));
    assert.equal(bytes.subarray(0, 4).toString(), "wOF2");
  }
  const html = await fs.readFile(path.join(root, "index.html"), "utf8");
  assert.doesNotMatch(html, /maximum-scale|user-scalable|fonts\.googleapis/);
  assert.match(html, /name="description"\s+content="[^\"]+"/);
  assert.match(html, /rel="canonical" href="https:\/\/ahmadalhariri\.dev\/"/);
});

test("experience sorts newest first and project slugs are URL-safe", async () => {
  const { sortExperience, slugify, descriptionBlocks, formatPeriod } = await import("../src/lib/text.ts");
  const job = (id, period) => ({ id, period, company: "", role: "", roleAr: "", description: "", descriptionAr: "" });
  const order = sortExperience([
    job("ptc", "2022 - 2023"),
    job("daraa", "May 2026 - Aug 2026"),
    job("smart", "2023"),
    job("free", "2022 - Present"),
    job("future", "2023 - 2025"),
  ]).map((j) => j.id);
  assert.deepEqual(order, ["free", "daraa", "future", "smart", "ptc"]);
  assert.equal(slugify("Daraa Governorate Attendance Portal"), "daraa-governorate-attendance-portal");
  assert.equal(slugify(" Daftar "), "daftar");
  assert.equal(formatPeriod("May 2026 - Present", true), "أيار 2026 - الآن");
  const blocks = descriptionBlocks("Intro line.\n\nKey Features:\n• One\n• Two");
  assert.equal(blocks[0].text, "Intro line.");
  assert.deepEqual(blocks[1], { heading: "Key Features:", items: ["One", "Two"] });
});

test("review countries keep their flag and follow the page language", async () => {
  const { countryLabel } = await import("../src/lib/countries.ts");
  assert.equal(countryLabel("السعودية🇸🇦", "en"), "🇸🇦 Saudi Arabia");
  assert.equal(countryLabel("SY", "ar"), "🇸🇾 سوريا");
  assert.equal(countryLabel("Atlantis", "en"), "Atlantis");
});
