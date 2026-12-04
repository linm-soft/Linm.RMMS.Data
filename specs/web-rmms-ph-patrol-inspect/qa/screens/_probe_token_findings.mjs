import pw from "file:///D:/AI-Extension/AI-AutoCode/node_modules/playwright/index.js";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const base = "http://localhost:9301";
const buf = readFileSync("D:/AI-Rules/Linm.Development.Rules/e2e.local.json");
const j = JSON.parse(buf.toString("utf8").replace(/^\uFEFF/, ""));
const browser = await pw.chromium.launch({ headless: true });
const page = await browser.newPage();
let lastAuth = "";
page.on("request", (req) => {
  if (!/mobile-bff.*patrol/i.test(req.url())) return;
  const h = req.headers();
  if (h.authorization) lastAuth = h.authorization;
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

await page.goto(base + "/dang-nhap", { waitUntil: "domcontentloaded" });
await page.locator("#f-user, input[type=text]").first().fill(j.user);
await page.locator("#f-pass, input[type=password]").first().fill(j.password);
await page.locator("#btn-login, button[type=submit]").first().click({ force: true });
await page.waitForFunction(() => !/dang-nhap|login/i.test(location.pathname), {
  timeout: 30000,
});
await page.goto(base + "/hoat-dong/tuan/tuan-kiem", { waitUntil: "domcontentloaded" });
await page.waitForTimeout(2500);
console.log("auth_len", lastAuth.length);

const urls = [
  "https://mobile-bff.rmms.vn/mobile-bff/api/v1/patrol/findings?page=1&pageSize=10",
  "https://mobile-bff.rmms.vn/mobile-bff/api/v1/patrol/findings?page=1&pageSize=10&status=Open",
];
const out = [];
for (const u of urls) {
  const res = await page.request.get(u, { headers: { Authorization: lastAuth } });
  const text = await res.text();
  out.push({ status: res.status(), url: u, body: text.slice(0, 500) });
  console.log(res.status(), u, text.slice(0, 300));
}
writeFileSync(join(__dirname, "_probe_token_findings.result.json"), JSON.stringify(out, null, 2));
await browser.close();
