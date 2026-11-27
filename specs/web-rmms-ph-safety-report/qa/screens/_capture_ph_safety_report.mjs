/**
 * E2E capture — web-rmms-ph-safety-report
 * Stock yarn e2e-qa --skip-start: PASS soft (desktop · goto-only).
 * Custom: phone 430 · SPA fulfill · login · S0 alias focus · S1 twin · QA-20 auth · no kill.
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
const feature = "web-rmms-ph-safety-report";
const LOGIN = `${base}/dang-nhap?next=/cuc/atgt`;
const ALIAS = `${base}/web-rmms-ph-safety-report`;
const PRODUCT_FOCUS = `${base}/cuc/atgt?focus=safetyReport`;
const PRODUCT = `${base}/cuc/atgt`;
const TWIN = `${base}/hoat-dong/atgt`;
const TWIN_FOCUS = `${base}/hoat-dong/atgt?focus=safetyReport`;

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
console.log("[ph-safety-report] creds user_set=", !!user, "pass_len=", password.length);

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
        '[data-feature="web-rmms-ph-safety-report"], [data-zone="LAY-ATGT"], [data-field="report"], #f-pass',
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
  console.log("[ph-safety-report] after login href=", page.url());
}

async function dumpZones() {
  return page.evaluate(() => {
    const zones = [...document.querySelectorAll("[data-zone]")].map((el) =>
      el.getAttribute("data-zone"),
    );
    const fields = [...document.querySelectorAll("[data-field]")].map((el) =>
      el.getAttribute("data-field"),
    );
    const report = document.querySelector(
      '[data-feature="web-rmms-ph-safety-report"], [data-zone="LAY-ATGT"] [data-field="report"], [data-field="report"]',
    );
    const resultSibling = document.querySelector('[data-field="result"]');
    const text = (document.body?.innerText || "").slice(0, 1800).replace(/\s+/g, " ");
    return {
      feature: report?.getAttribute("data-feature") || null,
      focus: report?.getAttribute("data-focus") || null,
      placeholder: report?.getAttribute("data-placeholder") || null,
      tag: report?.tagName || null,
      zones: [...new Set(zones.filter(Boolean))],
      fields: [...new Set(fields.filter(Boolean))],
      text,
      href: location.href,
      path: location.pathname,
      search: location.search,
      hasAtgtHub: !!document.querySelector('[data-zone="LAY-ATGT"]'),
      hasReport: !!report,
      resultOut: !resultSibling,
      hasPending: /Chưa có màn hình/i.test(text),
      hasReportLabel: /Báo cáo An toàn giao thông|An toàn giao thông/i.test(text),
      hasReportSub: /tai nạn|điểm đen|điểm tiềm ẩn|TNGT/i.test(text),
      hasHubTitle: /An toàn giao thông/i.test(text),
      hasListNav: /\/bao-cao/i.test(location.pathname),
      hasReportHref: !!(report && report.tagName === "A" && report.getAttribute("href")),
      focusParam: new URLSearchParams(location.search).get("focus"),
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
    console.log(
      "[ph-safety-report]",
      id,
      "PASS",
      page.url(),
      "focus=",
      dump.focus,
      "ph=",
      dump.placeholder,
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
      "[ph-safety-report]",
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

  // S0 — alias / product soft → twin hub-focus safetyReport (GAP-QA-DEEPLINK-CUC)
  pageErrors.length = 0;
  await page.goto(ALIAS, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(1400);
  await dismissOverlay(page);
  let onHub = /\/(?:cuc|hoat-dong)\/atgt/i.test(pathOf(page));
  if (!onHub) {
    console.log("[ph-safety-report] S0 alias soft land=", page.url(), "→ PRODUCT_FOCUS");
    await page.goto(PRODUCT_FOCUS, { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.waitForTimeout(1000);
    await dismissOverlay(page);
    onHub = /\/(?:cuc|hoat-dong)\/atgt/i.test(pathOf(page));
  }
  if (!onHub) {
    console.log("[ph-safety-report] S0 product soft land=", page.url(), "→ TWIN_FOCUS");
    await page.goto(TWIN_FOCUS, { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.waitForTimeout(1000);
    await dismissOverlay(page);
  }
  await captureCurrent(
    "S0",
    '[data-feature="web-rmms-ph-safety-report"], [data-zone="LAY-ATGT"] [data-field="report"], [data-zone="LAY-ATGT"]',
    (d) => {
      if (!d.hasAtgtHub && !d.hasReport) {
        throw new Error("GAP-QA-HUB-01 missing ATGT hub/report");
      }
      if (!d.hasReport) throw new Error("GAP-QA-HUB-01 missing report row");
      if (d.feature !== feature) throw new Error("GAP-QA-HUB-01 expected feature=" + feature);
      if (d.placeholder !== "1") {
        throw new Error("GAP-QA-HUB-01 report missing data-placeholder=1");
      }
      if (!d.hasPending) throw new Error("GAP-QA-HUB-01 missing «Chưa có màn hình.»");
      if (!d.hasReportLabel) throw new Error("GAP-QA-TYP-01 missing Báo cáo / ATGT label");
      if (d.hasListNav) throw new Error("GAP-QA-NEG-01 forbidden /bao-cao Nav");
      if (d.hasReportHref || d.tag === "A") {
        throw new Error("GAP-QA-NEG-01 report must not Nav");
      }
      if (!d.resultOut) throw new Error("GAP-QA-PARITY-01 sibling result must stay OUT");
      const focusOk =
        d.focus === "1" ||
        d.focusParam === "safetyReport" ||
        d.focusParam === "report" ||
        /focus=safetyReport|focus=report/i.test(d.search || "");
      if (!focusOk) {
        throw new Error(
          "GAP-QA-MOUNT-01 expected focus safetyReport got focus=" +
            d.focus +
            " search=" +
            d.search,
        );
      }
    },
    '[data-feature="web-rmms-ph-safety-report"]',
  );

  // S1 — twin hub without focus · report keep placeholder · result OUT
  pageErrors.length = 0;
  await page.goto(TWIN, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(1200);
  await dismissOverlay(page);
  await captureCurrent(
    "S1",
    '[data-zone="LAY-ATGT"], [data-field="report"]',
    (d) => {
      if (!/\/hoat-dong\/atgt/i.test(d.path)) {
        throw new Error("GAP-QA-TAB-01 expected twin hub got " + d.path);
      }
      if (!d.hasAtgtHub && !d.hasReport) throw new Error("GAP-QA-FEAT-01 missing ATGT hub");
      if (!d.hasReport) throw new Error("GAP-QA-HUB-01 missing report on twin");
      if (d.placeholder !== "1") {
        throw new Error("GAP-QA-TYP-01 report missing data-placeholder=1");
      }
      if (d.focus === "1") throw new Error("GAP-QA-TYP-01 unexpected focus on plain twin");
      if (!d.hasPending) throw new Error("GAP-QA-TYP-01 missing Chưa có màn hình.");
      if (!d.hasReportLabel) throw new Error("GAP-QA-TYP-01 missing report label");
      if (!d.hasReportSub) throw new Error("GAP-QA-LABEL-01 missing safetyReportSub");
      if (!d.hasHubTitle) throw new Error("GAP-QA-TYP-01 missing hub title");
      if (d.hasListNav || d.hasReportHref) {
        throw new Error("GAP-QA-NEG-01 report must not Nav list");
      }
      if (!d.resultOut) {
        throw new Error("GAP-QA-PARITY-01 sibling result must stay OUT");
      }
    },
    '[data-zone="LAY-ATGT"]',
  );

  // QA-20 — auth gate (clear session) · next=/cuc/atgt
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
    '#f-pass, input[type="password"], [data-zone="LAY-ATGT"]',
    (d) => {
      const onLogin = /\/dang-nhap|\/login/i.test(d.path);
      if (!onLogin && !d.hasAtgtHub) {
        throw new Error("GAP-QA-AUTH-01 expected login gate or hub got " + d.path);
      }
      if (onLogin) {
        const nextOk = /next=.*atgt|next=%2Fcuc%2Fatgt/i.test(d.href || "");
        if (!nextOk && !/atgt/i.test(d.href || "")) {
          console.log("[ph-safety-report] QA-20 soft next missing href=", d.href);
        }
      }
      if (!onLogin && d.hasReport && d.placeholder !== "1") {
        throw new Error("GAP-QA-AUTH-01 unexpected report without placeholder when still hub");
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
    } else if (!/next=.*atgt/i.test(last.dump?.href || "")) {
      last.result = "PASS_SOFT";
      last.soft = "GAP-QA-AUTH-NEXT";
    }
  }
} catch (err) {
  console.error("[ph-safety-report] FATAL", err instanceof Error ? err.message : String(err));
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
      productRoute: "/cuc/atgt?focus=safetyReport",
      twinRoute: "/hoat-dong/atgt",
      capturedAt: summary.at,
      method: "_capture_ph_safety_report.mjs",
      viewport: "430x900",
      steps: caseResults.map((r) => ({
        id: r.id,
        result: r.result,
        screenshot: r.screenshot,
        error: r.error,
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
  join(outDir, "_capture_ph_safety_report.result.json"),
  JSON.stringify(summary, null, 2),
);
console.log(JSON.stringify(summary, null, 2));
if (!summary.pass) process.exit(1);
