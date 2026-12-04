# QA — Scenarios — cuc-ke-hoach-thong-tin-detail

| Field | Value |
|-------|-------|
| feature | `cuc-ke-hoach-thong-tin-detail` |
| this role | `qa` · `/agent-qa-mobile` |
| status | **blocked** · verdict **FAIL** |
| packKind | **`sheet`** |
| taskId | `task_74539383` |
| e2eQa | **ON** · `yarn e2e-qa-mobile` **1×** · `ios_test_phase=phase1_iphone` · **A4-IPAD DEFER** |
| store_qa | **run_store** · capture **skip** (CLI FAIL · no CORE PNG) |
| e2e result | **ok:false** · A10-BFF **PASS** · MAESTRO-IOS/AND **FAIL** · A11/A9/A3/P6/P6-2 **FAIL** |
| method | e2e runtime · yarn e2e-qa-mobile · **cấm** GenerateImage · **cấm** yarn e2e-qa / start:std / mfeStdUrl · **cấm** CLI lần 2 |
| align | `/review-align-ux-ios-android` · **N/A** (thiếu CORE PNG `qa/screens/{case}.png`) |
| API / BFF | host listen **:5101** + **:5202** · `--skip-start` · `--skip-build` · `--bundle-id=com.drvn.rmms.store` · `--package-name=com.drvn.rmms.store` |
| updatedAt | `2026-11-18T20:45:41.000Z` |

**Scope:** slug `cuc-ke-hoach-thong-tin-detail` · `#sc-cuc-ke-hoach-thong-tin-detail` · RO sheet GET by id. **Cấm** invent ERP.* / mfeStdUrl / write / PATCH progress.

## Verdict

**FAIL** · queue `failed` · next `qa_fail_rollback`

## VERIFY GATE

| Gate | Result |
|------|--------|
| API `:5101` healthy | **PASS** (`--skip-start`) |
| Mobile.Bff `:5202` healthy | **PASS** (A10-BFF) |
| iOS sim `com.drvn.rmms.store` | **launch OK** · Maestro assert `#sc-home` **FAIL** |
| Android Pixel_2 + store APK | **install OK** · Maestro assert `#sc-home` **FAIL** |
| `yarn e2e-qa-mobile` CLI | **FAIL** · `ok: false` · **1 run only** · 2026-11-18T20:43:35Z→20:45:20Z |
| Visual Aligned (Read CORE) | **N/A** · thiếu `qa/screens/A3-CORE.png` / `P6-CORE.png` |

## Device AC (slug only)

| ID | Scenario | Expect | Actual | Result |
|----|----------|--------|--------|--------|
| QA-01 | Cold start store app | Guest/home hoặc login readable | iOS+Android mở **Đăng nhập** (RMMS · Tài khoản/Mật khẩu) — **không** thấy `#sc-home` | **FAIL** |
| QA-02 | Login demo → list → detail | Title Chi tiết kế hoạch · fields RO | Không tới màn (assert sc-home fail trước A11 shot) | **FAIL** |
| QA-03 | Fields Mã/Tiêu đề/Tuyến/… · empty→— | Khớp design-compact | Không harvest CORE | **FAIL** |
| QA-04 | Real BFF GET `maintenance/work-orders/{id}` | Detail từ BFF | A10 listen OK · UI chưa chứng | **FAIL** (UI) |
| QA-05 | Empty/miss + Thử lại · toast · loading | 404/null/catch chrome | Không PNG | **FAIL** |
| QA-06 | Watermark | Không watermark | Không PNG | **N/A** |
| QA-TAB-01 | tabs:none | Không tab mới | Không chứng live | **FAIL** (cite) |

## Store Must × feature

| Case | Store | Result | Evidence |
|------|-------|--------|----------|
| A10-BFF | A10 · P11 | **PASS** | BFF :5202 health |
| A11-LAUNCH | A11 | **FAIL** | no `qa/screens/A11-LAUNCH.png` · Maestro stop @ sc-home |
| A9-LOGIN | A9 · P10 | **FAIL** | not harvested |
| A3-CORE | A3 · A11 | **FAIL** · GAP-QA-STORE-01 | not harvested |
| P6-CORE | P6 · P11 | **FAIL** · GAP-QA-STORE-03 | not harvested |
| P6-CORE-2 | P6 | **FAIL** | not harvested |
| A4-IPAD | A4 | **DEFER** Phase 1 | — |

## E2E screenshots

method = `e2e runtime · yarn e2e-qa-mobile` · **1×** · `--ios-phase=phase1_iphone` · `--skip-start` · `--skip-build` · cases `A11-LAUNCH,A10-BFF,A9-LOGIN,A3-CORE,P6-CORE,P6-CORE-2`

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App gọi BFF | BFF :5202 listen | Health OK | **PASS** | — |
| A11-LAUNCH | Cold start iPhone | Guest/home | Maestro: `id: sc-home` **FAILED** · debug shot = login form | **FAIL** | `_maestro_ios/.../step-004-assertCondition-sc-home.png` (debug only · **cấm** promote CORE) |
| A9-LOGIN | Đăng nhập demo | Form → home | not reached (flow stop) | **FAIL** | — |
| A3-CORE | `#sc-cuc-ke-hoach-thong-tin-detail` iPhone | Title + fields RO | not reached | **FAIL** · GAP-QA-STORE-01 | — |
| P6-CORE | detail Android | Title + fields RO | `sc-home` FAIL · debug = login | **FAIL** · GAP-QA-STORE-03 | `_maestro_android/.../step-004-assertCondition-sc-home.png` |
| P6-CORE-2 | Fold 2 Android | Không đen | not reached | **FAIL** | — |

CLI root (verbatim): `Assertion is false: id: sc-home is visible` (iOS + Android) sau `launchApp clearState` — cold start store hiện **Đăng nhập**, không guest `#sc-home`.

## Align UX (Read CORE)

| Check | Result | Notes |
|-------|--------|-------|
| A3-CORE vs `#sc-cuc-ke-hoach-thong-tin-detail` iOS proto | **N/A** | thiếu CORE PNG · GAP-MOB-E2E-VIS-01 |
| P6-CORE vs Android proto | **N/A** | thiếu CORE PNG |
| Debug login vs end-user job detail | **N/A** | cán bộ chưa vào Chi tiết kế hoạch |

## Gaps

| Gap | Severity | Repro |
|-----|----------|-------|
| GAP-QA-STORE-01 | Must | iOS Maestro stop @ `sc-home` · cold start = login sheet · không harvest A11/A9/A3 |
| GAP-QA-STORE-03 | Must | Android Maestro stop @ `sc-home` · không harvest P6 |
| GAP-MOB-E2E-VIS-01 | Must | Không CORE PNG → **cấm** visual Aligned |
| GAP-QA-E2E-FLOW-01 | Must | Flow yaml expect guest `#sc-home` trước login; store clearState mở thẳng Đăng nhập — Pending capture sửa wait `Đăng nhập`/`f-user` rồi deep link list→row→detail |
| GAP-QA-E2E (entry debt) | Info | Hub `cuc-ke-hoach` planInfo pending · entry deep link `linmrmms://app/cuc/ke-hoach/thong-tin` · Android manifest thiếu pathPrefix `/cuc` |

## T-QA-PLAN-INFO-DETAIL

- Runtime e2e **ran** (not static-only) · **1× only**
- Store pack **incomplete** — **cấm** READY_TO_SUBMIT · **cấm** phase=review / completed
- Worker: **skip** capture · enqueue **qa_fail_rollback** / review-code path

## Handoff → rollback

| Field | Value |
|-------|-------|
| verdict | FAIL |
| next | `qa_fail_rollback` · queue `failed` |
| fix hint | Pending capture: Maestro wait login (`f-user`/`Đăng nhập`) thay `sc-home` khi clearState · rồi deep link list→`field-code`→`#sc-cuc-ke-hoach-thong-tin-detail` · giữ `--bundle-id/--package-name=com.drvn.rmms.store` · **cấm** mfeStdUrl · **cấm** CLI lần 2 trong task này |
