import pw from "file:///D:/AI-Extension/AI-AutoCode/node_modules/playwright/index.js";
const { chromium } = pw;

const user = process.env.QLBD_USER || process.env.E2E_USER || "";
const password = process.env.QLBD_PASSWORD || process.env.E2E_PASSWORD || "";
const base = "http://localhost:9301/web-rmms-ph-plan-z2-sudden";

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 430, height: 900 } });

async function loginIfNeeded() {
  const path = new URL(page.url()).pathname;
  const onLogin = /dang-nhap|login/i.test(path);
  const pass = page.locator("#f-pass, input[type=password]").first();
  const hasPass = (await pass.count()) > 0 && (await pass.isVisible().catch(() => false));
  if (!onLogin && !hasPass) return;
  await page.waitForSelector("#f-pass, input[type=password]", { timeout: 8000 }).catch(() => {});
  const u = page.locator("#f-user, input[name=username], input[type=text]").first();
  const p = page.locator("#f-pass, input[type=password]").first();
  if (await u.count()) await u.fill(user);
  if (await p.count()) await p.fill(password);
  const btn = page.locator("#btn-login, button[type=submit]").first();
  if (await btn.count()) await btn.click();
  await page
    .waitForFunction(() => !/dang-nhap|login/i.test(location.pathname), { timeout: 20000 })
    .catch(() => {});
}

async function probe(label, url, waitMs = 3500) {
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
  await loginIfNeeded();
  if (/dang-nhap|login/i.test(new URL(page.url()).pathname)) {
    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
    await loginIfNeeded();
  }
  await page.waitForTimeout(waitMs);
  const body = (await page.locator("body").innerText().catch(() => ""))
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 900);
  const htmlHints = await page.evaluate(() => {
    const t = document.body?.innerText || "";
    return {
      title: document.title,
      path: location.pathname + location.search,
      hasPlaceholder: !!document.querySelector('[data-placeholder="1"]'),
      feature: document.querySelector("[data-feature]")?.getAttribute("data-feature") || null,
      sudden: t.includes("Sửa chữa đột xuất") || t.includes("đột xuất"),
      chua: t.includes("Chưa có màn hình"),
      keHoach: t.includes("Kế hoạch bảo trì"),
      tuanDuong: t.includes("Tuần đường") || t.includes("Ghim vị trí"),
      splash: t.includes("Đang tải"),
      notFound: t.includes("không tồn tại") || t.includes("404"),
      zone2: t.includes("Khu") && t.includes("2"),
    };
  });
  console.log(JSON.stringify({ label, ...htmlHints, body }, null, 2));
}

await probe("S0", base, 5000);
await probe("S1", base, 2500);
await probe("QA-20", base + "/new", 2500);
await browser.close();
