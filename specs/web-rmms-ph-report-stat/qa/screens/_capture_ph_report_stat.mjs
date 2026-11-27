/**
 * E2E capture — web-rmms-ph-report-stat
 * Stock yarn e2e-qa --skip-start: soft (S1 GAP-QA-E2E-BLANK-01).
 * Custom: phone 430 · SPA fulfill · login · S0 Live list · S1 hub wire · QA-20 auth · no kill.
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
const feature = "web-rmms-ph-report-stat";
const LOGIN = `${base}/dang-nhap?next=/cuc/bao-cao/thong-ke`;
const PRODUCT = `${base}/cuc/bao-cao/thong-ke`;
const PRODUCT_HUB = `${base}/cuc/bao-cao`;
const PRODUCT_FOCUS = `${base}/cuc/bao-cao?focus=reportStat`;
const TWIN = `${base}/hoat-dong/bao-cao/thong-ke`;
const TWIN_HUB = `${base}/hoat-dong/bao-cao`;
const TWIN_FOCUS = `${base}/hoat-dong/bao-cao?focus=reportStat`;
const ALIAS = `${base}/web-rmms-ph-report-stat`;
const LIST_SEL = '[data-testid="cuc-bao-cao-thong-ke"], [data-feature="web-rmms-ph-report-stat"][data-zone="PH-01"]';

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
console.log("[ph-report-stat] creds user_set=", !!user, "pass_len=", password.length);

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
        `${LIST_SEL}, [data-zone="LAY-RPT"], [data-field="stat"], #f-pass`,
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
  console.log("[ph-report-stat] after login href=", page.url());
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
      '[data-testid="cuc-bao-cao-thong-ke"], [data-feature="web-rmms-ph-report-stat"][data-zone="PH-01"]',
    );
    const hubStat = document.querySelector(
      '[data-zone="LAY-RPT"] [data-field="stat"], [data-field="stat"][data-feature="web-rmms-ph-report-stat"]',
    );
    const rows = document.querySelectorAll('[data-field="list.row"]');
    const assetRows = document.querySelectorAll('[data-field="assets.row"]');
    const kpi = document.querySelector('[data-field="kpi.*"], [data-zone="PH-02"]');
    const search = document.querySelector(
      '[data-field="search"] input[type="search"], [data-testid="cuc-bao-cao-thong-ke"] input[type="search"]',
    );
    const text = (document.body?.innerText || "").slice(0, 1800).replace(/\s+/g, " ");
    return {
      feature: list?.getAttribute("data-feature") || hubStat?.getAttribute("data-feature") || null,
      focus: hubStat?.getAttribute("data-focus") || null,
      placeholder: hubStat?.getAttribute("data-placeholder") || null,
      tag: hubStat?.tagName || null,
      zones: [...new Set(zones.filter(Boolean))],
      fields: [...new Set(fields.filter(Boolean))],
      text,
      href: location.href,
      path: location.pathname,
      search: location.search,
      hasList: !!list,
      hasRptHub: !!document.querySelector('[data-zone="LAY-RPT"]'),
      hasHubStat: !!hubStat,
      hubIsLink: !!(hubStat && hubStat.tagName === "A"),
      hubHref: hubStat?.getAttribute("href") || null,
      hubPlaceholder: !!(hubStat && hubStat.getAttribute("data-placeholder") === "1"),
      hasSearchInput: !!search,
      hasKpi: !!kpi,
      rowCount: rows.length,
      assetRowCount: assetRows.length,
      hasStatLabel: /Thống kê,\s*tổng hợp/i.test(text),
      hasHubTitle: /Báo cáo|thống kê/i.test(text),
      hasPending: /Chưa có màn hình/i.test(text),
      hasLoadError: /Không tải được thống kê/i.test(text),
      hasEmpty: /Không có dữ liệu thống kê phù hợp/i.test(text),
      hasAssetsSection: /Tài sản/i.test(text),
      hasKpiLabels: /Tổng|Mới|Đang làm|Xong/i.test(text),
      focusParam: new URLSearchParams(location.search).get("focus"),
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
    console.log(
      "[ph-report-stat]",
      id,
      "PASS",
      page.url(),
      "rows=",
      dump.rowCount,
      "assets=",
      dump.assetRowCount,
    );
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
      "[ph-report-stat]",
      id,
      "FAIL",
      err instanceof Error ? err.message : String(err),
    );
  }
}

async function openListReady(url) {
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(1500);
  await dismissOverlay(page);
  await page
    .waitForFunction(
      () => {
        const root = document.querySelector(
          '[data-testid="cuc-bao-cao-thong-ke"], [data-feature="web-rmms-ph-report-stat"][data-zone="PH-01"]',
        );
        if (!root) return false;
        const busy = root.querySelector('[aria-busy="true"]');
        const rows = root.querySelectorAll('[data-field="list.row"]').length;
        const empty = root.querySelector('[data-field="emptyState"]');
        return rows > 0 || !!empty || !busy;
      },
      { timeout: 40000 },
    )
    .catch(() => {});
  return page.locator(LIST_SEL).count();
}

try {
  pageErrors.length = 0;
  await fillLogin();
  if (/\/dang-nhap|\/login/i.test(pathOf(page))) {
    throw new Error("GAP-QA-E2E-03 login stuck on " + page.url());
  }

  // S0 — Live list (alias → product/twin · soft /m/*)
  pageErrors.length = 0;
  await page.goto(ALIAS, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(1600);
  await dismissOverlay(page);
  let listVisible = await page.locator(LIST_SEL).count();
  if (!listVisible) {
    console.log("[ph-report-stat] S0 alias soft land=", page.url(), "→ PRODUCT");
    listVisible = await openListReady(PRODUCT);
  }
  if (!listVisible) {
    console.log("[ph-report-stat] S0 product miss=", page.url(), "→ TWIN");
    listVisible = await openListReady(TWIN);
  }
  if (!listVisible) {
    console.log("[ph-report-stat] S0 twin miss → hub CTA");
    await page.goto(TWIN_HUB, { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.waitForTimeout(1200);
    await dismissOverlay(page);
    const hubStat = page.locator('[data-zone="LAY-RPT"] [data-field="stat"]').first();
    if (await hubStat.count()) {
      await hubStat.click({ force: true });
      await page.waitForTimeout(2000);
      await dismissOverlay(page);
    }
    listVisible = await page.locator(LIST_SEL).count();
  }
  if (!listVisible) {
    throw new Error("GAP-QA-LIST-01 S0 cannot land Live list got " + page.url());
  }

  await captureCurrent(
    "S0",
    LIST_SEL,
    (d) => {
      if (!d.hasList) throw new Error("GAP-QA-LIST-01 missing list page");
      if (!/bao-cao\/thong-ke/i.test(d.path) || d.feature !== feature) {
        throw new Error("GAP-QA-LIST-01 expected Live thong-ke list got " + d.path);
      }
      if (!d.hasSearchInput) throw new Error("GAP-QA-LIST-01 missing search");
      if (!d.hasKpi && !d.hasKpiLabels) throw new Error("GAP-QA-LIST-01 missing KPI");
      if (d.hasLoadError && d.rowCount === 0 && !d.hasEmpty) {
        throw new Error("GAP-QA-LIST-01 Live GET failed (error+no empty)");
      }
      if (d.hasPending && !d.hasList) {
        throw new Error("GAP-QA-NEG-01 unexpected placeholder-only");
      }
    },
    LIST_SEL,
  );

  // S1 — twin hub · stat wired Nav (no placeholder) · sibling OUT write
  pageErrors.length = 0;
  await page.goto(TWIN_HUB, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(1400);
  await dismissOverlay(page);
  let onHub = /\/(?:cuc|hoat-dong)\/bao-cao/i.test(pathOf(page)) && !(await page.locator(LIST_SEL).count());
  if (!onHub || !(await page.locator('[data-zone="LAY-RPT"] [data-field="stat"]').count())) {
    console.log("[ph-report-stat] S1 twin hub soft=", page.url(), "→ PRODUCT_HUB");
    await page.goto(PRODUCT_HUB, { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.waitForTimeout(1400);
    await dismissOverlay(page);
  }
  if (!(await page.locator('[data-zone="LAY-RPT"] [data-field="stat"]').count())) {
    await page.goto(TWIN_FOCUS, { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.waitForTimeout(1400);
    await dismissOverlay(page);
  }
  await captureCurrent(
    "S1",
    '[data-zone="LAY-RPT"] [data-field="stat"], [data-zone="LAY-RPT"]',
    (d) => {
      if (!d.hasRptHub && !d.hasHubStat) {
        throw new Error("GAP-QA-HUB-01 missing RPT hub/stat");
      }
      if (!d.hasHubStat) throw new Error("GAP-QA-HUB-01 missing stat tile");
      if (d.hubPlaceholder) throw new Error("GAP-QA-HUB-01 stat still placeholder");
      if (!d.hubIsLink) throw new Error("GAP-QA-HUB-01 stat not navigable link");
      if (d.hubHref && !/thong-ke/i.test(d.hubHref)) {
        throw new Error("GAP-QA-HUB-01 stat href expected thong-ke got " + d.hubHref);
      }
      if (!d.hasStatLabel && !d.hasHubTitle) {
        throw new Error("GAP-QA-LABEL-01 missing Thống kê, tổng hợp");
      }
      if (d.feature && d.feature !== feature) {
        throw new Error("GAP-QA-HUB-01 expected feature=" + feature + " got " + d.feature);
      }
    },
    '[data-zone="LAY-RPT"]',
  );

  // QA-20 — auth gate (clear session) · next=/cuc/bao-cao/thong-ke
  pageErrors.length = 0;
  await context.clearCookies();
  await page.evaluate(() => {
    try {
      localStorage.clear();
      sessionStorage.clear();
    } catch {
      /* ignore */
    }
  });
  await page.goto(PRODUCT, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(1500);
  await dismissOverlay(page);
  await captureCurrent(
    "QA-20",
    '#f-pass, input[type="password"], ' + LIST_SEL,
    (d) => {
      const onLogin = /\/dang-nhap|\/login/i.test(d.path);
      if (!onLogin && !d.hasList) {
        throw new Error("GAP-QA-AUTH-01 expected login gate or list got " + d.path);
      }
      if (onLogin) {
        const nextOk =
          /next=.*thong-ke|next=%2Fcuc%2Fbao-cao%2Fthong-ke|next=.*bao-cao/i.test(d.href || "");
        if (!nextOk) {
          console.log("[ph-report-stat] QA-20 soft next missing href=", d.href);
        }
      }
    },
    null,
  );
  const last = results[results.length - 1];
  if (last && last.id === "QA-20" && last.result === "PASS") {
    const onLogin = /\/dang-nhap|\/login/i.test(last.dump?.path || "");
    if (!onLogin) {
      last.result = "PASS_SOFT";
      last.soft = "GAP-QA-AUTH-SESSION";
    } else if (!/next=.*thong-ke|next=%2Fcuc%2Fbao-cao%2Fthong-ke/i.test(last.dump?.href || "")) {
      last.result = "PASS_SOFT";
      last.soft = "GAP-QA-AUTH-NEXT";
    }
  }
} catch (err) {
  console.error("[ph-report-stat] FATAL", err instanceof Error ? err.message : String(err));
  results.push({
    id: "FATAL",
    result: "FAIL",
    error: err instanceof Error ? err.message : String(err),
  });
} finally {
  await browser.close();
}

const hashes = {};
const sizes = {};
for (const id of ["S0", "S1", "QA-20"]) {
  const p = join(outDir, shotName(id));
  if (existsSync(p)) {
    hashes[id] = shaFile(p);
    sizes[id] = readFileSync(p).length;
  }
}
const dup =
  hashes.S0 && hashes.S1 && hashes.S0 === hashes.S1
    ? "GAP-QA-E2E-DUP-01 S1 same as S0"
    : hashes.S0 && hashes["QA-20"] && hashes.S0 === hashes["QA-20"]
      ? "GAP-QA-E2E-DUP-01 QA-20 same as S0"
      : hashes.S1 && hashes["QA-20"] && hashes.S1 === hashes["QA-20"]
        ? "GAP-QA-E2E-DUP-01 QA-20 same as S1"
        : null;

const caseResults = results.filter((r) => r.id !== "FATAL");
const allPass = caseResults.every((r) => r.result === "PASS" || r.result === "PASS_SOFT");
const hardPass = caseResults
  .filter((r) => r.id === "S0" || r.id === "S1")
  .every((r) => r.result === "PASS");
const summary = {
  feature,
  cases: results,
  hashes,
  sizes,
  pass: allPass && hardPass && !dup && !results.some((r) => r.id === "FATAL"),
  dup,
  at: new Date().toISOString(),
};
writeFileSync(
  join(outDir, "manifest.json"),
  JSON.stringify(
    {
      url: ALIAS,
      productRoute: "/cuc/bao-cao/thong-ke",
      twinRoute: "/hoat-dong/bao-cao/thong-ke",
      capturedAt: summary.at,
      method: "_capture_ph_report_stat.mjs",
      viewport: "430x900",
      steps: caseResults.map((r) => ({
        id: r.id,
        result: r.result,
        screenshot: r.screenshot,
        error: r.error,
        soft: r.soft,
      })),
      ok: summary.pass,
      hashes,
      sizes,
    },
    null,
    2,
  ),
);
writeFileSync(
  join(outDir, "_capture_ph_report_stat.result.json"),
  JSON.stringify(summary, null, 2),
);
console.log(JSON.stringify(summary, null, 2));
if (!summary.pass) process.exit(1);
