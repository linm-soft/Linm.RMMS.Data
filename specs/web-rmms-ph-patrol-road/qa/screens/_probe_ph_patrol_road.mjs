import pw from "file:///D:/AI-Extension/AI-AutoCode/node_modules/playwright/index.js";
import { readFileSync } from "node:fs";

const { chromium } = pw;
const buf = readFileSync("D:/AI-Rules/Linm.Development.Rules/e2e.local.json");
const s =
  buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf
    ? buf.slice(3).toString("utf8")
    : buf.toString("utf8").replace(/^\uFEFF/, "");
const cred = JSON.parse(s);
const base = "http://localhost:9301";
const browser = await chromium.launch({ headless: true });
const page = await (await browser.newContext({ viewport: { width: 430, height: 900 } })).newPage();

await page.route(/http:\/\/localhost:9301(\/[^?]*)?(\?.*)?$/, async (route) => {
  const req = route.request();
  if (req.resourceType() !== "document") {
    await route.continue();
    return;
  }
  const url = req.url();
  if (/\/(linm-rmms-mobile\.js|index\.html)(\?|$)/.test(url) || /\.[a-z0-9]+(\?|$)/i.test(url)) {
    await route.continue();
    return;
  }
  const r = await page.request.get(base + "/");
  await route.fulfill({
    status: 200,
    contentType: "text/html; charset=utf-8",
    body: await r.text(),
  });
});

await page.goto(base + "/dang-nhap", { waitUntil: "domcontentloaded", timeout: 60000 });
await page.waitForSelector("#f-pass", { timeout: 20000 });
await page.locator("#f-user, input[type=text]").first().fill(cred.user);
await page.locator("#f-pass").fill(cred.password);
await page.locator("#btn-login, button:has-text('Đăng nhập')").first().click({ force: true });
await page.waitForFunction(() => !/dang-nhap|login/i.test(location.pathname), { timeout: 30000 });
console.log("after login", page.url());

for (const u of [
  "/cuc/tuan",
  "/hoat-dong/tuan",
  "/cuc/tuan/tuan-duong",
  "/hoat-dong/tuan/tuan-duong",
  "/web-rmms-ph-patrol-road",
]) {
  await page.goto(base + u, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(2500);
  const dump = await page.evaluate(() => ({
    path: location.pathname,
    zones: [
      ...new Set(
        [...document.querySelectorAll("[data-zone]")].map((e) => e.getAttribute("data-zone")),
      ),
    ],
    fields: [
      ...new Set(
        [...document.querySelectorAll("[data-field]")].map((e) => e.getAttribute("data-field")),
      ),
    ],
    testids: [
      ...new Set(
        [...document.querySelectorAll("[data-testid]")].map((e) =>
          e.getAttribute("data-testid"),
        ),
      ),
    ],
    features: [
      ...new Set(
        [...document.querySelectorAll("[data-feature]")].map((e) =>
          e.getAttribute("data-feature"),
        ),
      ),
    ],
    text: (document.body?.innerText || "").slice(0, 600).replace(/\s+/g, " "),
  }));
  console.log("URL", u, JSON.stringify(dump));
}

await browser.close();
