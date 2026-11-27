import pw from "file:///D:/AI-Extension/AI-AutoCode/node_modules/playwright/index.js";
import { readFileSync } from "node:fs";

const base = "http://localhost:9301";
let user = process.env.QLBD_USER || "";
let password = process.env.QLBD_PASSWORD || "";
if (!user || !password) {
  const buf = readFileSync("D:/AI-Rules/Linm.Development.Rules/e2e.local.json");
  const s = buf.toString("utf8").replace(/^\uFEFF/, "");
  const j = JSON.parse(s);
  user = j.user;
  password = j.password;
}

const browser = await pw.chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 430, height: 900 } });
const apis = [];
page.on("response", async (res) => {
  const u = res.url();
  if (/patrol\/(findings|sessions)/i.test(u)) {
    let body = "";
    try {
      body = (await res.text()).slice(0, 400);
    } catch {
      /* ignore */
    }
    apis.push({ status: res.status(), url: u.slice(0, 220), body });
  }
});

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
await page.locator("#f-user, input[type=text]").first().fill(user);
await page.locator("#f-pass, input[type=password]").first().fill(password);
await page.locator("#btn-login, button[type=submit]").first().click({ force: true });
await page.waitForFunction(() => !/dang-nhap|login/i.test(location.pathname), {
  timeout: 30000,
});
await page.goto(base + "/hoat-dong/tuan/tuan-kiem", {
  waitUntil: "domcontentloaded",
  timeout: 60000,
});
await page.waitForTimeout(2500);
const vals = await page
  .locator("#patrol-inspect-session option")
  .evaluateAll((o) => o.filter((x) => x.value).map((x) => x.value));
console.log("sessions", vals.length, "first", vals[0]);
if (vals[0]) {
  await page.selectOption("#patrol-inspect-session", vals[0]);
  await page.waitForTimeout(3000);
}
const dump = await page.evaluate(() => ({
  text: (document.body?.innerText || "").slice(0, 600).replace(/\s+/g, " "),
  rows: document.querySelectorAll('[data-field="list.row"]').length,
  failed: /Không tải được/i.test(document.body?.innerText || ""),
  empty: /Không có phát hiện/i.test(document.body?.innerText || ""),
  path: location.pathname,
}));
console.log("dump", JSON.stringify(dump));
console.log("APIS count", apis.length);
for (const a of apis.slice(-10)) console.log(JSON.stringify(a));
await browser.close();
