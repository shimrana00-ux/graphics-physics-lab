import { chromium } from "playwright";
import assert from "node:assert/strict";

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
try {
  await page.goto("http://127.0.0.1:4173/", { waitUntil: "networkidle" });
  assert.match(await page.title(), /Graphics & Physics Lab/);
  const cards = page.locator("article.card");
  assert.equal(await cards.count(), 10, "hub should list all ten experiments");
  for (let i = 0; i < await cards.count(); i++) {
    const card = cards.nth(i);
    assert.ok(await card.locator('a[href*="github.io"]').count() >= 1, "each experiment needs a live demo link");
    assert.ok(await card.locator('a[href*="github.com"]').count() >= 1, "each experiment needs a source link");
  }
  await page.setViewportSize({ width: 390, height: 844 });
  assert.equal(await cards.count(), 10, "all experiment cards remain in the DOM at mobile width");
  console.log("Graphics & Physics Lab smoke test passed: ten experiment cards, live/source links, and mobile viewport.");
} finally {
  await browser.close();
}
