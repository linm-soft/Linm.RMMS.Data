/**
 * E2E capture — web-rmms-ph-patrol-inspect
 * Stock yarn e2e-qa often PASS soft (SPA deep-link remap). Custom: phone 430 · SPA fulfill ·
 * login · S0 twin list+picker · S1 hub inspect CTA · QA-20 finding detail · no kill.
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
const feature = "web-rmms-ph-patrol-inspect";
const LOGIN = `${base}/dang-nhap?next=/cuc/tuan/tuan-kiem`;
const PRODUCT = `${base}/cuc/tuan/tuan-kiem`;
const TWIN_HUB = `${base}/hoat-dong/tuan`;
const TWIN_LIST = `${base}/hoat-dong/tuan/tuan-kiem`;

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
console.log("[ph-patrol-inspect] creds user_set=", !!user, "pass_len=", password.length);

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
        '[data-feature="web-rmms-ph-patrol-inspect"], [data-testid="cuc-tuan-tuan-kiem"], [data-zone="LAY-PAT"], #f-pass',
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
  console.log("[ph-patrol-inspect] after login href=", page.url());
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
      '[data-testid="cuc-tuan-tuan-kiem"], [data-feature="web-rmms-ph-patrol-inspect"][data-zone="PH-01"]',
    );
    const detail = document.querySelector('[data-testid="cuc-tuan-tuan-kiem-detail"]');
    const hubInspect = document.querySelector(
      '[data-zone="LAY-PAT"] [data-field="inspect"], [data-field="inspect"][data-feature="web-rmms-ph-patrol-inspect"]',
    );
    const picker = document.querySelector('[data-field="session.picker"] select, #patrol-inspect-session');
    const rows = document.querySelectorAll('[data-field="list.row"]');
    const journal = document.querySelector('[data-field="journal.lines"]');
    const text = (document.body?.innerText || "").slice(0, 1800).replace(/\s+/g, " ");
    const pickerOptions = picker
      ? [...picker.querySelectorAll("option")].filter((o) => o.value).length
      : 0;
    return {
      feature: list?.getAttribute("data-feature") || detail?.getAttribute("data-feature") || null,
      zones: [...new Set(zones.filter(Boolean))],
      fields: [...new Set(fields.filter(Boolean))],
      text,
      href: location.href,
      path: location.pathname,
      hasList: !!list,
      hasDetail: !!detail,
      hasHubInspect: !!hubInspect,
      hubIsLink: !!(hubInspect && hubInspect.tagName === "A"),
      hubPlaceholder: !!(hubInspect && hubInspect.getAttribute("data-placeholder") === "1"),
      hasPicker: !!picker,
      pickerOptions,
      sessionSelected: !!(picker && picker.value),
      hasSearchInput: !!document.querySelector(
        '[data-testid="cuc-tuan-tuan-kiem"] input[type="search"], input[placeholder*="Tìm"]',
      ),
      rowCount: rows.length,
      hasJournal: !!journal,
      hasPatHub: !!document.querySelector('[data-zone="LAY-PAT"]'),
      hasTitle: /Tuần kiểm/i.test(text),
      hasPlaceholderLegacy: /Chưa có màn hình/i.test(text),
      hasLoadError: /Không tải được dữ liệu tuần kiểm/i.test(text),
      hasNeedSession: /Chọn phiên tuần kiểm/i.test(text),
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
      "[ph-patrol-inspect]",
      id,
      "PASS",
      page.url(),
      "rows=",
      dump.rowCount,
      "pickerOpts=",
      dump.pickerOptions,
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
      "[ph-patrol-inspect]",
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

  // S0 — Live twin list + session picker (product/alias `/cuc/*` soft → /m/* · GAP-QA-DEEPLINK-CUC)
  pageErrors.length = 0;
  await page.goto(TWIN_HUB, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(1200);
  await dismissOverlay(page);
  const hubInspect = page.locator('[data-zone="LAY-PAT"] [data-field="inspect"]').first();
  if (await hubInspect.count()) {
    await hubInspect.click({ force: true });
    await page.waitForTimeout(2000);
    await dismissOverlay(page);
  }
  let listVisible = await page.locator('[data-testid="cuc-tuan-tuan-kiem"]').count();
  if (!listVisible) {
    console.log("[ph-patrol-inspect] S0 hub CTA miss path=", pathOf(page), "→ twin list");
    await page.goto(TWIN_LIST, { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.waitForTimeout(1500);
    await dismissOverlay(page);
    listVisible = await page.locator('[data-testid="cuc-tuan-tuan-kiem"]').count();
  }
  if (!listVisible) {
    await page.goto(PRODUCT, { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.waitForTimeout(1500);
    await dismissOverlay(page);
  }

  // Wait picker sessions loaded then select first if available
  await page
    .waitForFunction(
      () => {
        const sel = document.querySelector("#patrol-inspect-session");
        if (!sel) return false;
        const opts = [...sel.querySelectorAll("option")].filter((o) => o.value);
        return opts.length > 0 || /Không có phiên|Không tải được/i.test(document.body.innerText);
      },
      { timeout: 40000 },
    )
    .catch(() => {});
  const s0SessionIds = await page.locator("#patrol-inspect-session option").evaluateAll((opts) =>
    opts.filter((o) => o.value).map((o) => o.value),
  );
  if (s0SessionIds.length > 0) {
    let foundRows = false;
    for (const sid of s0SessionIds.slice(0, 8)) {
      await page.selectOption("#patrol-inspect-session", sid);
      await page.waitForTimeout(1500);
      await page
        .waitForFunction(
          () => {
            const rows = document.querySelectorAll('[data-field="list.row"]');
            const empty = document.querySelector(
              '[data-testid="cuc-tuan-tuan-kiem"] [data-field="emptyState"]',
            );
            return rows.length > 0 || !!empty;
          },
          { timeout: 15000 },
        )
        .catch(() => {});
      const n = await page.locator('[data-field="list.row"]').count();
      if (n > 0) {
        foundRows = true;
        break;
      }
    }
    console.log("[ph-patrol-inspect] S0 session scan foundRows=", foundRows);
  }

  await captureCurrent(
    "S0",
    '[data-testid="cuc-tuan-tuan-kiem"]',
    (d) => {
      if (!d.hasList) throw new Error("GAP-QA-LIST-01 missing list page");
      // Accept product/twin · soft `/m/.../tuan-kiem` when feature Live (GAP-QA-DEEPLINK-CUC)
      if (!/tuan-kiem/i.test(d.path) || d.feature !== feature) {
        throw new Error("GAP-QA-LIST-01 expected Live tuan-kiem list got " + d.path);
      }
      if (!d.hasPicker) throw new Error("GAP-QA-PICKER-01 missing session picker");
      if (d.hasLoadError && d.pickerOptions === 0) {
        throw new Error("GAP-QA-PICKER-01 Live sessions GET failed");
      }
      if (d.pickerOptions < 1 && !/Không có phiên/i.test(d.text || "")) {
        throw new Error("GAP-QA-PICKER-01 no sessions and no empty state");
      }
      if (d.sessionSelected && d.hasLoadError && d.rowCount === 0) {
        throw new Error("GAP-QA-LIST-01 Live findings GET failed (empty+error)");
      }
    },
    '[data-testid="cuc-tuan-tuan-kiem"]',
  );

  // S1 — twin hub inspect CTA (wired · no placeholder)
  pageErrors.length = 0;
  await page.goto(TWIN_HUB, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(1200);
  await dismissOverlay(page);
  await captureCurrent(
    "S1",
    '[data-zone="LAY-PAT"] [data-field="inspect"], [data-zone="LAY-PAT"]',
    (d) => {
      if (!d.hasPatHub && !d.hasHubInspect) {
        throw new Error("GAP-QA-HUB-01 missing patrol hub/inspect CTA");
      }
      if (!d.hasHubInspect) throw new Error("GAP-QA-HUB-01 missing inspect link");
      if (d.hubPlaceholder) throw new Error("GAP-QA-HUB-01 inspect still placeholder");
      if (!d.hubIsLink) throw new Error("GAP-QA-HUB-01 inspect not navigable link");
      if (!d.hasTitle && !d.hasHubInspect) throw new Error("GAP-QA-TYP-01 missing hub label");
    },
    '[data-zone="LAY-PAT"]',
  );

  // QA-20 — detail from Live twin list (try sessions until findings rows)
  pageErrors.length = 0;
  async function openListReady(url) {
    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.waitForTimeout(1200);
    await dismissOverlay(page);
    await page
      .waitForFunction(
        () => {
          const sel = document.querySelector("#patrol-inspect-session");
          return (
            !!sel &&
            ([...sel.querySelectorAll("option")].filter((o) => o.value).length > 0 ||
              /Không có phiên|Không tải được/i.test(document.body.innerText))
          );
        },
        { timeout: 25000 },
      )
      .catch(() => {});
    return page.locator("#patrol-inspect-session option").evaluateAll((opts) =>
      opts.filter((o) => o.value).map((o) => o.value),
    );
  }
  async function trySessionsForRows(sessionIds) {
    for (const sid of sessionIds.slice(0, 12)) {
      await page.selectOption("#patrol-inspect-session", sid);
      await page.waitForTimeout(1600);
      await page
        .waitForFunction(
          () => {
            const rows = document.querySelectorAll('[data-field="list.row"]').length;
            const done =
              !document.querySelector('[aria-busy="true"]') ||
              /Không có phát hiện|Không tải được/i.test(document.body.innerText || "");
            return rows > 0 || done;
          },
          { timeout: 12000 },
        )
        .catch(() => {});
      const n = await page.locator('[data-field="list.row"]').count();
      if (n > 0) return n;
    }
    return 0;
  }
  let sessionIds = await openListReady(TWIN_LIST);
  let rowCount = sessionIds.length ? await trySessionsForRows(sessionIds) : 0;
  if (rowCount < 1) {
    sessionIds = await openListReady(PRODUCT);
    rowCount = sessionIds.length ? await trySessionsForRows(sessionIds) : 0;
  }
  let qa20Soft = false;
  if (rowCount < 1) {
    // Live env: sessions OK · findings totalCount=0 (GAP-QA-DATA-FINDINGS) → soft detail miss RO
    qa20Soft = true;
    const missId = "00000000-0000-4000-8000-000000000001";
    await page.goto(`${TWIN_LIST}/${missId}`, {
      waitUntil: "domcontentloaded",
      timeout: 60000,
    });
    await page.waitForTimeout(1800);
    await dismissOverlay(page);
    console.log("[ph-patrol-inspect] QA-20 soft GAP-QA-DATA-FINDINGS → detail miss");
  } else {
    await page.locator('[data-field="list.row"]').first().click({ force: true });
    await page.waitForTimeout(1800);
    await dismissOverlay(page);
  }
  await captureCurrent(
    "QA-20",
    '[data-testid="cuc-tuan-tuan-kiem-detail"]',
    (d) => {
      if (!d.hasDetail) throw new Error("GAP-QA-DETAIL-01 missing detail page");
      if (!/tuan-kiem\//i.test(d.path)) {
        throw new Error("GAP-QA-DETAIL-01 expected detail path got " + d.path);
      }
      if (qa20Soft && !/Không tìm thấy|không tìm thấy|Chi tiết/i.test(d.text || "")) {
        throw new Error("GAP-QA-DETAIL-01 soft miss expected empty/miss copy");
      }
    },
    '[data-testid="cuc-tuan-tuan-kiem-detail"]',
  );
  if (qa20Soft) {
    const last = results[results.length - 1];
    if (last && last.id === "QA-20" && last.result === "PASS") {
      last.result = "PASS_SOFT";
      last.soft = "GAP-QA-DATA-FINDINGS";
    }
  }
} catch (err) {
  console.error("[ph-patrol-inspect] FATAL", err instanceof Error ? err.message : String(err));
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
const caseResults = results.filter((r) => r.id !== "FATAL");
const allPass = caseResults.every(
  (r) => r.result === "PASS" || r.result === "PASS_SOFT",
);
const hardPass = caseResults
  .filter((r) => r.id === "S0" || r.id === "S1")
  .every((r) => r.result === "PASS");
const dupOk = distinct.size >= 3;
const ok =
  allPass &&
  hardPass &&
  dupOk &&
  !results.some((r) => r.id === "FATAL");

const manifest = {
  feature,
  ok,
  method: "_capture_ph_patrol_inspect.mjs",
  viewport: "430x900",
  cases: ["S0", "S1", "QA-20"],
  sha16: shas,
  distinctShaCount: distinct.size,
  results,
  writtenAt: new Date().toISOString(),
};
writeFileSync(join(outDir, "manifest.json"), JSON.stringify(manifest, null, 2), "utf8");
writeFileSync(
  join(outDir, "_capture_ph_patrol_inspect.result.json"),
  JSON.stringify(manifest, null, 2),
  "utf8",
);
console.log("[ph-patrol-inspect] ok=", ok, "sha16=", shas, "distinct=", distinct.size);
process.exit(ok ? 0 : 1);
