/**
 * E2E capture — web-rmms-ph-asset-other
 * Stock yarn e2e-qa --skip-start: S1 GAP-QA-E2E-DUP-01 (S0≡S1 alias) · QA-20 → /new (RO N/A).
 * Custom: phone 430 · SPA fulfill · login · S0 alias focus · S1 product no-focus · QA-20 twin · no kill.
 */
import pw from "file:///D:/AI-Extension/AI-AutoCode/node_modules/playwright/index.js";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const { chromium: chromiumLauncher } = pw;
const __dirname = dirname(fileURLToPath(import.meta.url));
const outDir = __dirname;
const base = "http://localhost:9301";
const feature = "web-rmms-ph-asset-other";
const LOGIN = `${base}/dang-nhap?next=/cuc/tai-san`;
const ALIAS = `${base}/web-rmms-ph-asset-other`;
const PRODUCT_FOCUS = `${base}/cuc/tai-san?focus=assetOther`;
const PRODUCT = `${base}/cuc/tai-san`;
const TWIN = `${base}/hoat-dong/tai-san`;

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
console.log("[ph-asset-other] creds user_set=", !!user, "pass_len=", password.length);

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
        '[data-feature="web-rmms-ph-asset-other"], [data-zone="LAY-ASSET"], [data-zone="PH-HUB"], #f-pass',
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
  console.log("[ph-asset-other] after login href=", page.url());
}

async function dumpZones() {
  return page.evaluate(() => {
    const zones = [...document.querySelectorAll("[data-zone]")].map((el) =>
      el.getAttribute("data-zone"),
    );
    const fields = [...document.querySelectorAll("[data-field]")].map((el) =>
      el.getAttribute("data-field"),
    );
    const other = document.querySelector(
      '[data-feature="web-rmms-ph-asset-other"], [data-field="other"]',
    );
    const text = (document.body?.innerText || "").slice(0, 1600).replace(/\s+/g, " ");
    return {
      feature: other?.getAttribute("data-feature") || null,
      focus: other?.getAttribute("data-focus") || null,
      placeholder: other?.getAttribute("data-placeholder") || null,
      zones: [...new Set(zones.filter(Boolean))],
      fields: [...new Set(fields.filter(Boolean))],
      text,
      href: location.href,
      path: location.pathname,
      search: location.search,
      hasAssetHub: !!document.querySelector('[data-zone="LAY-ASSET"]'),
      hasOtherTile: !!other,
      hasPending: /Chưa có màn hình/i.test(text),
      hasOtherLabel: /Tài sản khác/i.test(text),
      hasOtherSub: /bến|tránh|kè/i.test(text),
      hasListNav: /\/cuc\/tai-san\/khac|\/khac/i.test(location.pathname),
      hasNavTo: !!(other && other.querySelector("a[href], [to]")),
      hasRoadRoutes: /road-routes|ph-net/i.test(text),
    };
  });
}

async function captureCurrent(id, waitSel, assertFn, clipSel) {
  const file = shotName(id);
  const abs = join(outDir, file);
  try {
    if (waitSel) await page.waitForSelector(waitSel, { timeout: 25000 });
    await page.waitForTimeout(1600);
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
    console.log("[ph-asset-other]", id, "PASS", page.url(), "focus=", dump.focus);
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
      "[ph-asset-other]",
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

  // S0 — alias → hub-focus assetOther
  pageErrors.length = 0;
  await page.goto(ALIAS, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(1200);
  await dismissOverlay(page);
  if (!/\/cuc\/tai-san/i.test(pathOf(page))) {
    await page.goto(PRODUCT_FOCUS, { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.waitForTimeout(800);
  }
  await captureCurrent(
    "S0",
    '[data-feature="web-rmms-ph-asset-other"], [data-zone="LAY-ASSET"], [data-field="other"]',
    (d) => {
      if (!d.hasAssetHub && !d.hasOtherTile) throw new Error("GAP-QA-FEAT-01 missing asset hub/other");
      if (!d.hasOtherLabel) throw new Error("GAP-QA-FEAT-01 missing Tài sản khác label");
      if (d.placeholder !== "1") throw new Error("GAP-QA-HUB-01 other missing data-placeholder=1");
      if (d.focus !== "1") throw new Error("GAP-QA-HUB-01 expected data-focus=1 on assetOther");
      if (!d.hasPending) throw new Error("GAP-QA-HUB-01 missing placeholder text");
      if (d.hasListNav) throw new Error("GAP-QA-HUB-01 forbidden /khac Nav path");
      if (d.hasNavTo) throw new Error("GAP-QA-HUB-01 other tile must not Nav");
    },
    '[data-feature="web-rmms-ph-asset-other"]',
  );

  // S1 — product hub without focus · clip LAY-ASSET
  pageErrors.length = 0;
  await page.goto(PRODUCT, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(1200);
  await dismissOverlay(page);
  await captureCurrent(
    "S1",
    '[data-zone="LAY-ASSET"], [data-field="other"]',
    (d) => {
      if (!d.hasAssetHub && !d.hasOtherTile) throw new Error("GAP-QA-FEAT-01 missing asset hub");
      if (!d.hasOtherLabel) throw new Error("GAP-QA-TYP-01 missing Tài sản khác");
      if (d.placeholder !== "1") throw new Error("GAP-QA-TYP-01 other missing data-placeholder=1");
      if (d.focus === "1") throw new Error("GAP-QA-TYP-01 unexpected focus on plain product");
      if (!d.hasPending) throw new Error("GAP-QA-TYP-01 missing Chưa có màn hình.");
      if (!d.hasOtherSub) throw new Error("GAP-QA-TYP-01 missing assetOtherSub");
    },
    '[data-zone="LAY-ASSET"]',
  );

  // QA-20 — twin hub
  pageErrors.length = 0;
  await page.goto(TWIN, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(1200);
  await dismissOverlay(page);
  await captureCurrent(
    "QA-20",
    '[data-zone="LAY-ASSET"], [data-field="other"]',
    (d) => {
      if (!/\/hoat-dong\/tai-san/i.test(d.path)) {
        throw new Error("GAP-QA-TAB-01 expected twin /hoat-dong/tai-san got " + d.path);
      }
      if (!d.hasOtherTile) throw new Error("GAP-QA-TAB-01 missing other tile on twin");
      if (d.placeholder !== "1") throw new Error("GAP-QA-TAB-01 twin other missing placeholder");
      if (!d.hasPending || !d.hasOtherLabel) {
        throw new Error("GAP-QA-TAB-01 twin missing other placeholder label");
      }
    },
    null,
  );
} finally {
  await browser.close();
}

const hashes = {};
for (const id of ["S0", "S1", "QA-20"]) {
  const p = join(outDir, shotName(id));
  if (existsSync(p)) hashes[id] = shaFile(p);
}
const dup =
  hashes.S0 && hashes.S1 && hashes.S0 === hashes.S1
    ? "GAP-QA-E2E-DUP-01 S1 same as S0"
    : hashes.S0 && hashes["QA-20"] && hashes.S0 === hashes["QA-20"]
      ? "GAP-QA-E2E-DUP-01 QA-20 same as S0"
      : hashes.S1 && hashes["QA-20"] && hashes.S1 === hashes["QA-20"]
        ? "GAP-QA-E2E-DUP-01 QA-20 same as S1"
        : null;

const summary = {
  feature,
  cases: results,
  hashes,
  pass: results.every((r) => r.result === "PASS") && !dup,
  dup,
  at: new Date().toISOString(),
};
writeFileSync(
  join(outDir, "manifest.json"),
  JSON.stringify(
    {
      url: ALIAS,
      productRoute: "/cuc/tai-san?focus=assetOther",
      twinRoute: "/hoat-dong/tai-san",
      capturedAt: summary.at,
      method: "_capture_ph_asset_other.mjs",
      steps: results.map((r) => ({
        id: r.id,
        result: r.result,
        screenshot: r.screenshot,
        error: r.error,
      })),
      ok: summary.pass,
      hashes,
    },
    null,
    2,
  ),
);
writeFileSync(join(outDir, "_capture_ph_asset_other.result.json"), JSON.stringify(summary, null, 2));
console.log(JSON.stringify(summary, null, 2));
if (!summary.pass) process.exit(1);
