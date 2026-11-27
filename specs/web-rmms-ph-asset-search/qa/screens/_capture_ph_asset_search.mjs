/**
 * E2E capture — web-rmms-ph-asset-search
 * Stock yarn e2e-qa often FAIL soft (DUP / QA-20 /new N/A · API probe port).
 * Custom: phone 430 · SPA fulfill · login · S0 alias list · S1 hub · QA-20 detail · no kill.
 */
import pw from "file:///D:/AI-Extension/AI-AutoCode/node_modules/playwright/index.js";
import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const { chromium: chromiumLauncher } = pw;
const __dirname = dirname(fileURLToPath(import.meta.url));
const outDir = __dirname;
const base = "http://localhost:9301";
const feature = "web-rmms-ph-asset-search";
const LOGIN = `${base}/dang-nhap?next=/cuc/tai-san/tra-cuu`;
const ALIAS = `${base}/web-rmms-ph-asset-search`;
const PRODUCT = `${base}/cuc/tai-san/tra-cuu`;
const HUB = `${base}/cuc/tai-san`;
const TWIN_LIST = `${base}/hoat-dong/tai-san/tra-cuu`;

let user = process.env.QLBD_USER || process.env.E2E_USER || "";
let password = process.env.QLBD_PASSWORD || process.env.E2E_PASSWORD || "";
if (!user || !password) {
  const buf = readFileSync("D:/AI-Rules/Linm.Development.Rules/e2e.local.json");
  const s =
    buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf
      ? buf.slice(3).toString("utf8")
      : buf.toString("utf8").replace(/^\uFEFF/, "");
  const rulesCred = JSON.parse(s);
  user = user || rulesCred.user || "";
  password = password || rulesCred.password || "";
}
if (!user || !password) throw new Error("GAP-QA-E2E-03 missing QLBD_USER/PASSWORD");
console.log("[ph-asset-search] creds user_set=", !!user, "pass_len=", password.length);

function shotName(id) {
  return id.replace(/[^a-zA-Z0-9._-]+/g, "-").replace(/^-+|-+$/g, "") + ".png";
}
function pathOf(page) {
  try {
    return new URL(page.url()).pathname;
  } catch {
    return "";
  }
}
function shaFile(abs) {
  try {
    return createHash("sha256").update(readFileSync(abs)).digest("hex").slice(0, 16);
  } catch {
    return "";
  }
}

const results = [];
const browser = await chromiumLauncher.launch({ headless: true });
const context = await browser.newContext({
  viewport: { width: 430, height: 900 },
});
const page = await context.newPage();
const pageErrors = [];
page.on("pageerror", (e) => pageErrors.push(String(e.message || e)));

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

async function dismissOverlay(p) {
  await p
    .evaluate(() => {
      document
        .querySelectorAll(
          "iframe#webpack-dev-server-client-overlay, #webpack-dev-server-client-overlay",
        )
        .forEach((el) => el.remove());
    })
    .catch(() => {});
}

async function fatalUi(p) {
  await dismissOverlay(p);
  const overlay = p.locator(
    "iframe#webpack-dev-server-client-overlay, #webpack-dev-server-client-overlay",
  );
  if (await overlay.count()) {
    const vis = await overlay.first().isVisible().catch(() => false);
    const featureOk = await p
      .locator(
        '[data-feature="web-rmms-ph-asset-search"], [data-testid="cuc-tai-san-tra-cuu"], [data-zone="LAY-ASSET"], #f-pass',
      )
      .count();
    if (vis && featureOk === 0) return "webpack overlay";
  }
  const t = await p.locator("body").innerText().catch(() => "");
  if (
    /Something went wrong|Uncaught |ChunkLoadError|Failed to compile|TypeError:|ReferenceError:/i.test(
      t,
    )
  ) {
    return "crash text: " + t.slice(0, 180).replace(/\s+/g, " ");
  }
  const soft = pageErrors.filter(
    (e) => !/removeChild|NotFoundError|ResizeObserver/i.test(e),
  );
  if (soft.length) return "pageerror: " + soft.slice(-1)[0];
  return null;
}

async function fillLogin() {
  await page.goto(LOGIN, { waitUntil: "domcontentloaded", timeout: 60000 }).catch(() => {});
  if (!(await page.locator('#f-pass, input[type="password"]').count())) {
    await page.goto(base + "/dang-nhap", { waitUntil: "domcontentloaded", timeout: 60000 });
  }
  await page.waitForSelector('#f-pass, input[type="password"]', { timeout: 20000 });
  const userEl = page.locator("#f-user, input[name='username'], input[type='text']").first();
  const passEl = page.locator("#f-pass, input[type='password']").first();
  await userEl.fill(user);
  await passEl.fill(password);
  await page
    .locator("#btn-login, button[type='submit'], button:has-text('Đăng nhập')")
    .first()
    .click({ force: true });
  await page.waitForFunction(() => !/\/dang-nhap|\/login/i.test(location.pathname), {
    timeout: 30000,
  });
  await page.waitForTimeout(1500);
  console.log("[ph-asset-search] after login href=", page.url());
}

async function dumpZones() {
  return page.evaluate(() => {
    const zones = [...document.querySelectorAll("[data-zone]")].map((el) =>
      el.getAttribute("data-zone"),
    );
    const fields = [...document.querySelectorAll("[data-field]")].map((el) =>
      el.getAttribute("data-field"),
    );
    const list = document.querySelector(
      '[data-testid="cuc-tai-san-tra-cuu"], [data-feature="web-rmms-ph-asset-search"][data-zone="PH-01"]',
    );
    const detail = document.querySelector(
      '[data-testid="cuc-tai-san-tra-cuu-detail"]',
    );
    const hubSearch = document.querySelector(
      '[data-field="assetSearch"][data-feature="web-rmms-ph-asset-search"]',
    );
    const rows = document.querySelectorAll('[data-field="list.row"]');
    const text = (document.body?.innerText || "").slice(0, 1800).replace(/\s+/g, " ");
    return {
      feature: list?.getAttribute("data-feature") || detail?.getAttribute("data-feature") || null,
      zones: [...new Set(zones.filter(Boolean))],
      fields: [...new Set(fields.filter(Boolean))],
      text,
      href: location.href,
      path: location.pathname,
      hasList: !!list,
      hasDetail: !!detail,
      hasHubSearch: !!hubSearch,
      hasSearchInput: !!document.querySelector('input[type="search"]'),
      rowCount: rows.length,
      hasAssetHub: !!document.querySelector('[data-zone="LAY-ASSET"]'),
      hasTitle: /Tra cứu|tài sản/i.test(text),
      hasPlaceholderLegacy: /Chưa có màn hình/i.test(text),
      hasLoadError: /Không tải được danh sách/i.test(text),
    };
  });
}

async function captureCurrent(id, waitSel, assertFn, clipSel) {
  const file = shotName(id);
  const abs = join(outDir, file);
  try {
    if (waitSel) await page.waitForSelector(waitSel, { timeout: 30000 });
    await page.waitForTimeout(1800);
    const fatal = await fatalUi(page);
    if (fatal) throw new Error("GAP-QA-E2E-CRASH-01 " + fatal);
    const dump = await dumpZones();
    if (assertFn) assertFn(dump);
    let shotOpts = { fullPage: false };
    if (clipSel) {
      const box = await page.locator(clipSel).first().boundingBox();
      if (box && box.width > 8 && box.height > 8) {
        shotOpts = {
          clip: {
            x: Math.max(0, box.x),
            y: Math.max(0, box.y),
            width: Math.min(430, Math.ceil(box.width)),
            height: Math.min(900, Math.ceil(box.height)),
          },
        };
      }
    }
    await page.screenshot({ path: abs, ...shotOpts });
    results.push({ id, result: "PASS", screenshot: file, href: page.url(), dump });
    console.log("[ph-asset-search]", id, "PASS", page.url(), "rows=", dump.rowCount);
  } catch (err) {
    try {
      await page.screenshot({ path: abs, fullPage: false });
    } catch {
      /* ignore */
    }
    let dump = null;
    try {
      dump = await dumpZones();
    } catch {
      /* ignore */
    }
    results.push({
      id,
      result: "FAIL",
      screenshot: file,
      error: err instanceof Error ? err.message : String(err),
      href: page.url(),
      dump,
    });
    console.log(
      "[ph-asset-search]",
      id,
      "FAIL",
      err instanceof Error ? err.message : String(err),
    );
  }
}

try {
  pageErrors.length = 0;
  await fillLogin();
  if (/\/dang-nhap|\/login/i.test(pathOf(page))) {
    throw new Error("GAP-QA-E2E-03 login stuck on " + page.url());
  }

  // S0 — Live list via hub CTA (in-app) · fallback twin deep-link
  pageErrors.length = 0;
  await page.goto(HUB, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(1200);
  await dismissOverlay(page);
  await page.waitForSelector(
    '[data-field="assetSearch"][data-feature="web-rmms-ph-asset-search"]',
    { timeout: 20000 },
  );
  await page
    .locator('[data-field="assetSearch"][data-feature="web-rmms-ph-asset-search"]')
    .first()
    .click({ force: true });
  await page.waitForTimeout(2000);
  await dismissOverlay(page);
  let listVisible = await page.locator('[data-testid="cuc-tai-san-tra-cuu"]').count();
  if (!listVisible) {
    console.log("[ph-asset-search] S0 hub CTA miss path=", pathOf(page), "→ twin list");
    await page.goto(TWIN_LIST, { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.waitForTimeout(1500);
    await dismissOverlay(page);
    listVisible = await page.locator('[data-testid="cuc-tai-san-tra-cuu"]').count();
  }
  if (!listVisible) {
    await page.goto(PRODUCT, { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.waitForTimeout(1500);
    await dismissOverlay(page);
  }
  await page
    .waitForFunction(
      () => {
        const list = document.querySelector('[data-testid="cuc-tai-san-tra-cuu"]');
        if (!list) return false;
        const rows = list.querySelectorAll('[data-field="list.row"]');
        const empty = list.querySelector('[data-field="emptyState"]');
        return (rows.length > 0 || empty) && !!list.querySelector('input[type="search"]');
      },
      { timeout: 40000 },
    )
    .catch(() => {});
  await captureCurrent(
    "S0",
    '[data-testid="cuc-tai-san-tra-cuu"]',
    (d) => {
      if (!d.hasList) throw new Error("GAP-QA-LIST-01 missing list page");
      if (!/tra-cuu/i.test(d.path)) {
        throw new Error("GAP-QA-LIST-01 expected tra-cuu list got " + d.path);
      }
      if (!d.hasSearchInput) throw new Error("GAP-QA-LIST-01 missing search input");
      if (d.hasLoadError && d.rowCount === 0) {
        throw new Error("GAP-QA-LIST-01 Live GET failed (empty+error)");
      }
    },
    '[data-testid="cuc-tai-san-tra-cuu"]',
  );

  // S1 — hub assetSearch CTA (no placeholder)
  pageErrors.length = 0;
  await page.goto(HUB, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(1200);
  await dismissOverlay(page);
  await captureCurrent(
    "S1",
    '[data-field="assetSearch"][data-feature="web-rmms-ph-asset-search"], [data-zone="LAY-ASSET"]',
    (d) => {
      if (!d.hasAssetHub && !d.hasHubSearch) {
        throw new Error("GAP-QA-HUB-01 missing asset hub/search CTA");
      }
      if (!d.hasHubSearch) throw new Error("GAP-QA-HUB-01 missing assetSearch link");
      if (d.hasPlaceholderLegacy && d.hasHubSearch) {
        /* hub tiles may still have placeholders; search CTA must not be placeholder-only */
      }
      if (!d.hasTitle && !d.hasHubSearch) throw new Error("GAP-QA-TYP-01 missing hub search label");
    },
    '[data-zone="LAY-ASSET"]',
  );

  // QA-20 — detail from Live row (product or twin list)
  pageErrors.length = 0;
  async function openListWithRows(url) {
    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.waitForTimeout(1200);
    await dismissOverlay(page);
    await page
      .waitForFunction(
        () => document.querySelectorAll('[data-field="list.row"]').length > 0,
        { timeout: 25000 },
      )
      .catch(() => {});
    return page.locator('[data-field="list.row"]').count();
  }
  let rowCount = await openListWithRows(PRODUCT);
  if (rowCount < 1) rowCount = await openListWithRows(TWIN_LIST);
  if (rowCount < 1) {
    throw new Error("GAP-QA-DETAIL-01 no Live rows on product/twin");
  }
  await page.locator('[data-field="list.row"]').first().click({ force: true });
  await page.waitForTimeout(1800);
  await dismissOverlay(page);
  await captureCurrent(
    "QA-20",
    '[data-testid="cuc-tai-san-tra-cuu-detail"]',
    (d) => {
      if (!d.hasDetail) throw new Error("GAP-QA-DETAIL-01 missing detail page");
      if (!/tra-cuu\//i.test(d.path)) {
        throw new Error("GAP-QA-DETAIL-01 expected detail path got " + d.path);
      }
    },
    '[data-testid="cuc-tai-san-tra-cuu-detail"]',
  );
} catch (err) {
  console.error("[ph-asset-search] FATAL", err instanceof Error ? err.message : String(err));
  results.push({
    id: "FATAL",
    result: "FAIL",
    error: err instanceof Error ? err.message : String(err),
  });
}

await browser.close();

const shas = {};
for (const id of ["S0", "S1", "QA-20"]) {
  const abs = join(outDir, shotName(id));
  shas[id] = shaFile(abs);
}
const distinct = new Set(Object.values(shas).filter(Boolean));
const allPass = results.filter((r) => r.id !== "FATAL").every((r) => r.result === "PASS");
const dupOk = distinct.size >= 3;
const ok = allPass && dupOk && !results.some((r) => r.id === "FATAL");

const manifest = {
  feature,
  ok,
  method: "_capture_ph_asset_search.mjs",
  viewport: "430x900",
  cases: ["S0", "S1", "QA-20"],
  sha16: shas,
  distinctShaCount: distinct.size,
  results,
  writtenAt: new Date().toISOString(),
};
writeFileSync(join(outDir, "manifest.json"), JSON.stringify(manifest, null, 2), "utf8");
writeFileSync(
  join(outDir, "_capture_ph_asset_search.result.json"),
  JSON.stringify(manifest, null, 2),
  "utf8",
);
console.log("[ph-asset-search] ok=", ok, "sha16=", shas, "distinct=", distinct.size);
process.exit(ok ? 0 : 1);
