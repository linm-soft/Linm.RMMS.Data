# QA — Scenarios — ban-do

| Field | Value |
|-------|-------|
| feature | `ban-do` |
| this role | `qa` · `/agent-qa-mobile` |
| status | **blocked** · verdict **FAIL** |
| packKind | **`map`** |
| taskId | `task_ae19cda6` |
| e2eQa | **ON** · `yarn e2e-qa-mobile` **1×** · `ios_test_phase=phase1_iphone` (autoApprove) · **A4-IPAD DEFER** |
| store_qa | **run_store** (e2eQa=ON) · capture **skip** (CLI FAIL) |
| e2e result | **ok:false** · A10-BFF **PASS** · iOS launch **FAIL** · Android/Maestro **not reached** |
| method | e2e runtime · yarn e2e-qa-mobile · **cấm** GenerateImage · **cấm** yarn e2e-qa / start:std / mfeStdUrl · **cấm** CLI lần 2 |
| align | `/review-align-ux-ios-android` · **N/A** (thiếu CORE PNG) |
| API / BFF | host listen **:5101** + **:5202** · `--skip-start` (docker compose rebuild NU1301 GitHub Packages 401 — dùng process sẵn) |
| updatedAt | `2026-11-18T17:09:33.000Z` |

**Scope:** slug `ban-do` · `#sc-ban-do` · peer `#sc-gis-map` reuse. **Cấm** invent ERP.* / mfeStdUrl.

## Verdict

**FAIL** · queue `failed` · next `qa_fail_rollback`

## VERIFY GATE

| Gate | Result |
|------|--------|
| API `:5101` healthy | **PASS** (`--skip-start`) |
| Mobile.Bff `:5202` healthy | **PASS** (A10-BFF) |
| Docker compose rebuild API/BFF | **FAIL** NU1301 401 GitHub Packages (không block listen — host already up) |
| iOS simctl launch `org.linmsoft.rmms` | **FAIL** · FBSOpenApplicationServiceErrorDomain code=4 |
| Android / Maestro / PNG harvest | **not run** (stopped at iOS launch) |
| `yarn e2e-qa-mobile` CLI | **FAIL** · `ok: false` · **1 run only** |
| Visual Aligned (Read CORE) | **N/A** · thiếu PNG |

## Device AC (slug `ban-do` only)

| ID | Scenario | Expect | Actual | Result |
|----|----------|--------|--------|--------|
| QA-01 | Launch app iPhone → guest/login | App mở, không crash | `simctl launch` FAIL — CLI default bundleId `org.linmsoft.rmms` ≠ installed `com.drvn.rmms.store` | **FAIL** |
| QA-02 | Login demo → hub → `#sc-ban-do` | Title Bản đồ · map live | Không tới màn (launch fail) | **FAIL** |
| QA-03 | Dual chrome iOS Lớp/search/Hành lang · Android Danh sách | Khớp design-compact | Không harvest | **FAIL** |
| QA-04 | Real BFF overlay GET gis/* | Map từ BFF, không mock | A10 listen OK · UI chưa chứng | **FAIL** (UI) |
| QA-05 | Watermark / placeholder | Không watermark | Không PNG | **N/A** |

## Store Must × feature

| Case | Store | Result | Evidence |
|------|-------|--------|----------|
| A10-BFF | A10 · P11 | **PASS** | BFF :5202 health 200 |
| A11-LAUNCH | A11 | **FAIL** | không PNG · launch fail |
| A9-LOGIN | A9 · P10 | **FAIL** | not reached |
| A3-CORE | A3 · A11 | **FAIL** · GAP-QA-STORE-01 | not reached |
| P6-CORE | P6 · P11 | **FAIL** · GAP-QA-STORE-03 | not reached |
| P6-CORE-2 | P6 | **FAIL** | not reached |
| A4-IPAD | A4 | **DEFER** Phase 1 | — |

## E2E screenshots

method = `e2e runtime · yarn e2e-qa-mobile` · **1×** · `--ios-phase=phase1_iphone` · `--skip-start` · cases `A11-LAUNCH,A10-BFF,A9-LOGIN,A3-CORE,P6-CORE,P6-CORE-2`

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App gọi BFF | BFF :5202 listen | Health 200 | **PASS** | — |
| A11-LAUNCH | Cán bộ mở app trên iPhone | Guest/login entry, không đen | `simctl launch FAIL` domain=FBSOpenApplicationServiceErrorDomain code=4 · bundle launch `org.linmsoft.rmms` · sim đã cài `com.drvn.rmms.store` | **FAIL** | — |
| A9-LOGIN | Đăng nhập demo | Form → home | not reached | **FAIL** | — |
| A3-CORE | Vào `#sc-ban-do` iPhone | Title + map + dual chrome | not reached | **FAIL** · GAP-QA-STORE-01 | — |
| P6-CORE | Vào `#sc-ban-do` Android | Title + map + Danh sách | not reached (stopped iOS) | **FAIL** · GAP-QA-STORE-03 | — |
| P6-CORE-2 | Fold 2 Android | Không đen / khác fold | not reached | **FAIL** | — |

CLI JSON error (verbatim): `simctl launch FAIL: … open "org.linmsoft.rmms" failed.`

## Align UX (Read CORE)

| Check | Result | Notes |
|-------|--------|-------|
| A3-CORE vs `#sc-ban-do` iOS proto | **N/A** | thiếu PNG |
| P6-CORE vs `#sc-ban-do` Android proto | **N/A** | thiếu PNG |
| Title / end-user job | **N/A** | cán bộ chưa vào được bản đồ trên device E2E |

## Gaps

| Gap | Severity | Repro |
|-----|----------|-------|
| GAP-QA-STORE-01 | Must | iOS E2E launch default `org.linmsoft.rmms` trong khi app store/sim = `com.drvn.rmms.store` (LinmRmms.app) → không mở được CORE |
| GAP-QA-STORE-03 | Must | Android P6 không chạy vì CLI dừng sau iOS launch |
| GAP-QA-E2E (infra note) | Info | `docker compose up -d` rebuild API/BFF NU1301 401 nuget.pkg.github.com — host `dotnet` :5101/:5202 vẫn healthy · Pixel_2 cần `-no-window` (memory) |

## T-QA-BAN-DO

- Runtime e2e **ran** (not static-only) · **1× only**
- Store pack **incomplete** — **cấm** READY_TO_SUBMIT · **cấm** phase=review / completed
- Worker: **skip** capture · enqueue **qa_fail_rollback** / review-code path

## Handoff → rollback

| Field | Value |
|-------|-------|
| verdict | FAIL |
| next | `qa_fail_rollback` · queue `failed` |
| fix hint | E2E iOS `--bundle-id=com.drvn.rmms.store` (hoặc đồng bộ default CLI với CFBundleIdentifier store) · re-run capture từ Pending capture khi queue xong · **cấm** mfeStdUrl |
