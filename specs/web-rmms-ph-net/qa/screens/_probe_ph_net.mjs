import pw from "file:///D:/AI-Extension/AI-AutoCode/node_modules/playwright/index.js";
import { readFileSync } from "node:fs";

const { chromium } = pw;
const base = "http://localhost:9301";
let user = process.env.QLBD_USER || "";
let password = process.env.QLBD_PASSWORD || "";
if (!user || !password) {
  const j = JSON.parse(
    readFileSync("D:/AI-Rules/Linm.Development.Rules/e2e.local.json", "utf8").replace(/^\uFEFF/, ""),
  );
  user = j.user;
  password = j.password;
}

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 430, height: 900 } });
page.on("console", (m) => console.log("[console]", m.type(), m.text().slice(0, 200)));
page.on("pageerror", (e) => console.log("[pageerror]", String(e.message || e).slice(0, 200)));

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

await page.goto(base + "/dang-nhap", { waitUntil: "domcontentloaded" });
await page.waitForSelector("#f-pass, input[type=password]", { timeout: 20000 });
await page.locator("#f-user, input[type=text]").first().fill(user);
await page.locator("#f-pass, input[type=password]").first().fill(password);
await page.locator("#btn-login, button[type=submit]").first().click({ force: true });
await page.waitForFunction(() => !/dang-nhap|login/i.test(location.pathname), { timeout: 30000 });
console.log("afterLogin", page.url());

await page.evaluate(() => {
  try {
    sessionStorage.removeItem("rmms.nav.last");
  } catch {
    /* ignore */
  }
});

for (const href of [
  base + "/cuc/mang-luoi",
  base + "/m/cuc/mang-luoi",
  base + "/web-rmms-ph-net",
  base + "/m/web-rmms-ph-net",
]) {
  await page.goto(href, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(2500);
  const dump = await page.evaluate(() => ({
    path: location.pathname,
    testid: document.querySelector("[data-testid]")?.getAttribute("data-testid"),
    feature: document.querySelector("[data-feature]")?.getAttribute("data-feature"),
    zones: [...document.querySelectorAll("[data-zone]")]
      .map((e) => e.getAttribute("data-zone"))
      .filter(Boolean)
      .slice(0, 12),
    hasList: !!document.querySelector('[data-testid="cuc-mang-luoi"]'),
    text: (document.body?.innerText || "").slice(0, 220).replace(/\s+/g, " "),
  }));
  console.log("GOTO", href, "=>", JSON.stringify(dump));
}

await browser.close();
