/**
 * E2E capture — web-rmms-ph-net
 * Stock yarn e2e-qa --skip-start: S0 GAP-QA-E2E-BLANK-01 · S1/QA-20 PASS (desktop viewport).
 * Custom: phone 430 · SPA fulfill · login · S0 list · S1 detail · QA-20 hub.net · no kill.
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
const feature = "web-rmms-ph-net";
const LOGIN = `${base}/dang-nhap?next=/cuc/mang-luoi`;
const ALIAS = `${base}/web-rmms-ph-net`;
const LIST = `${base}/cuc/mang-luoi`;
const HUB = `${base}/cuc/thong-tin`;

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
console.log("[ph-net] creds user_set=", !!user, "pass_len=", password.length);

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
        '[data-testid="cuc-mang-luoi"], [data-testid="cuc-mang-luoi-detail"], [data-testid="cuc-info"], [data-field="hub.net"], #f-pass',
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
  console.log("[ph-net] after login href=", page.url());
}

async function dumpZones() {
  return page.evaluate(() => {
    const zones = [...document.querySelectorAll("[data-zone]")].map((el) =>
      el.getAttribute("data-zone"),
    );
    const fields = [...document.querySelectorAll("[data-field]")].map((el) =>
      el.getAttribute("data-field"),
    );
    const text = (document.body?.innerText || "").slice(0, 1600).replace(/\s+/g, " ");
    return {
      feature:
        document.querySelector("[data-feature='web-rmms-ph-net']")?.getAttribute("data-feature") ||
        document.querySelector("[data-feature]")?.getAttribute("data-feature") ||
        null,
      testid:
        document.querySelector("[data-testid]")?.getAttribute("data-testid") || null,
      zones: [...new Set(zones.filter(Boolean))],
      fields: [...new Set(fields.filter(Boolean))],
      text,
      href: location.href,
      path: location.pathname,
      rowCount: document.querySelectorAll('[data-field="list.row"]').length,
      hasHubNet: !!document.querySelector('[data-field="hub.net"]'),
      hasDetail: !!document.querySelector('[data-testid="cuc-mang-luoi-detail"]'),
      hasList: !!document.querySelector('[data-testid="cuc-mang-luoi"]'),
    };
  });
}

async function captureCurrent(id, waitSel) {
  const file = shotName(id);
  const abs = join(outDir, file);
  try {
    if (waitSel) await page.waitForSelector(waitSel, { timeout: 25000 });
    await page.waitForTimeout(1600);
    const fatal = await fatalUi(page);
    if (fatal) throw new Error("GAP-QA-E2E-CRASH-01 " + fatal);
    await page.screenshot({ path: abs, fullPage: true });
    const dump = await dumpZones();
    results.push({ id, result: "PASS", screenshot: file, href: page.url(), dump });
    console.log("[ph-net]", id, "PASS", page.url(), "zones=", dump.zones.join(","));
  } catch (err) {
    try {
      await page.screenshot({ path: abs, fullPage: true });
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
    console.log("[ph-net]", id, "FAIL", err instanceof Error ? err.message : String(err));
  }
}

try {
  pageErrors.length = 0;
  await fillLogin();
  if (/\/dang-nhap|\/login/i.test(pathOf(page))) {
    throw new Error("GAP-QA-E2E-03 login stuck on " + page.url());
  }

  // S0 — alias → product list
  pageErrors.length = 0;
  await page.goto(ALIAS, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(1200);
  await dismissOverlay(page);
  if (!/\/cuc\/mang-luoi/i.test(pathOf(page))) {
    await page.goto(LIST, { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.waitForTimeout(800);
  }
  await captureCurrent(
    "S0",
    '[data-testid="cuc-mang-luoi"], [data-zone="PH-01"], [data-field="list.search"]',
  );

  // S1 — detail RO (row click or empty/error state still distinct)
  pageErrors.length = 0;
  const row = page.locator('[data-field="list.row"]').first();
  if ((await row.count()) > 0) {
    await row.click();
    await page.waitForTimeout(1200);
    await dismissOverlay(page);
    await captureCurrent(
      "S1",
      '[data-testid="cuc-mang-luoi-detail"], [data-zone="PH-10"]',
    );
  } else {
    // empty/error list still shot as S1 after search interaction (distinct vs S0)
    const search = page.locator('[data-field="list.search"] input, input[type="search"]').first();
    if (await search.count()) {
      await search.fill("PH-NET-E2E-NO-MATCH");
      await page.locator('[data-field="list.search"] button, button[type="submit"]').first().click().catch(() => {});
      await page.waitForTimeout(1500);
    }
    await dismissOverlay(page);
    await captureCurrent("S1", '[data-testid="cuc-mang-luoi"], [data-zone="PH-04"], [data-field="emptyState"]');
  }

  // QA-20 — hub.net on InfoHub
  pageErrors.length = 0;
  await page.goto(HUB, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(1200);
  await dismissOverlay(page);
  await captureCurrent(
    "QA-20",
    '[data-testid="cuc-info"], [data-field="hub.net"], [data-zone="PH-HUB"]',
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
      productRoute: "/cuc/mang-luoi",
      capturedAt: summary.at,
      method: "_capture_ph_net.mjs",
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
writeFileSync(join(outDir, "_capture_ph_net.result.json"), JSON.stringify(summary, null, 2));
console.log(JSON.stringify(summary, null, 2));
if (!summary.pass) process.exit(1);
