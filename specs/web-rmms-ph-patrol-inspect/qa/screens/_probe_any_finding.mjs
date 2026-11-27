import pw from "file:///D:/AI-Extension/AI-AutoCode/node_modules/playwright/index.js";
import { readFileSync } from "node:fs";

const base = "http://localhost:9301";
let user = process.env.QLBD_USER || "";
let password = process.env.QLBD_PASSWORD || "";
if (!user || !password) {
  const buf = readFileSync("D:/AI-Rules/Linm.Development.Rules/e2e.local.json");
  const j = JSON.parse(buf.toString("utf8").replace(/^\uFEFF/, ""));
  user = j.user;
  password = j.password;
}

const browser = await pw.chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 430, height: 900 } });
const findingsHits = [];
page.on("response", async (res) => {
  const u = res.url();
  if (!/patrol\/findings\?/i.test(u)) return;
  let body = "";
  try {
    body = await res.text();
  } catch {
    return;
  }
  let total = 0;
  let firstId = "";
  try {
    const j = JSON.parse(body);
    total = j?.data?.totalCount ?? j?.data?.items?.length ?? 0;
    firstId = j?.data?.items?.[0]?.id || "";
  } catch {
    /* ignore */
  }
  findingsHits.push({ status: res.status(), total, firstId, url: u.slice(0, 180) });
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
await page.waitForTimeout(2000);
const vals = await page
  .locator("#patrol-inspect-session option")
  .evaluateAll((o) => o.filter((x) => x.value).map((x) => x.value));
console.log("sessions", vals.length);
for (const sid of vals.slice(0, 25)) {
  await page.selectOption("#patrol-inspect-session", sid);
  await page.waitForTimeout(900);
}
const nonempty = findingsHits.filter((h) => h.total > 0);
console.log("findingsCalls", findingsHits.length, "nonempty", nonempty.length);
console.log("sample", JSON.stringify(findingsHits.slice(0, 3)));
console.log("hit", JSON.stringify(nonempty[0] || null));

// also try in-page fetch without sessionId using app axios/cookies via page evaluate
const bare = await page.evaluate(async () => {
  try {
    const res = await fetch(
      "https://mobile-bff.rmms.vn/mobile-bff/api/v1/patrol/findings?page=1&pageSize=5",
      { credentials: "include" },
    );
    const text = await res.text();
    return { status: res.status, text: text.slice(0, 400) };
  } catch (e) {
    return { error: String(e) };
  }
});
console.log("bareFindings", JSON.stringify(bare));
await browser.close();
