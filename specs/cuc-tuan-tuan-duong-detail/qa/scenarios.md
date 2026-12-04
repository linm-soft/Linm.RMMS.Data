# QA — Scenarios — cuc-tuan-tuan-duong-detail

| Field | Value |
|-------|-------|
| feature | `cuc-tuan-tuan-duong-detail` |
| this role | `qa` · `/agent-qa-mobile` |
| status | **blocked** · verdict **FAIL** |
| packKind | **`sheet`** |
| taskId | `task_dcd94e88` |
| e2eQa | **ON** · `yarn e2e-qa-mobile` **1×** · `ios_test_phase=phase1_iphone` · **A4-IPAD DEFER** |
| store_qa | **run_store** · capture **skip** (CLI FAIL · no CORE PNG) |
| e2e result | **ok:false** · A10 **PASS** · A11/A9 PNG **PASS** · MAESTRO-IOS/AND **FAIL** · A3/P6/P6-2 **FAIL** |
| method | e2e runtime · yarn e2e-qa-mobile · **cấm** GenerateImage · **cấm** yarn e2e-qa / start:std / mfeStdUrl · **cấm** CLI lần 2 |
| align | `/review-align-ux-ios-android` · **N/A** (thiếu CORE PNG `A3-CORE.png` / `P6-CORE.png`) |
| API / BFF | host listen **:5101** + **:5202** · `--skip-start` · `--skip-build` · `--bundle-id/--package-name=com.drvn.rmms.store` |
| updatedAt | `2026-11-19T01:26:30.000Z` |

**Scope:** slug `cuc-tuan-tuan-duong-detail` · `#sc-cuc-tuan-tuan-duong-detail` · RO sheet GET `patrol/sessions/{id}` · hide-null · PH-10. **Cấm** invent ERP.* / mfeStdUrl / check-in write / HistoryDetail chrome.

## Verdict

**FAIL** · queue `failed` · next `qa_fail_rollback` · capture **skip** (default)

## VERIFY GATE

| Gate | Result |
|------|--------|
| API `:5101` healthy | **PASS** (`--skip-start` · docker Up) |
| Mobile.Bff `:5202` healthy | **PASS** (A10-BFF) |
| iOS sim iPhone 17 Pro Max | **Booted** · Maestro ran · stuck login (`sc-home` assert FAIL) |
| Android emulator adb | **PASS at CLI** (Pixel_2 booted · apk installed) · Maestro stuck login |
| `yarn e2e-qa-mobile` CLI | **FAIL** · `ok: false` · **1 run only** · AI-AutoCode cwd |
| Visual Aligned (Read CORE) | **N/A** · thiếu `qa/screens/A3-CORE.png` / `P6-CORE.png` · **GAP-MOB-E2E-VIS-01** |

## Device AC (slug only)

| ID | Scenario | Expect | Actual | Result |
|----|----------|--------|--------|--------|
| QA-01 | Cold start store app | Login/guest readable | A11 PNG login form OK | **PASS** (launch) |
| QA-02 | Login demo → list → detail | Title Chi tiết tuần đường · fields RO | Password không giữ · stuck login · không `sc-home` | **FAIL** |
| QA-03 | Fields Mã/Loại/Tuyến/KM/TT… · hide-null | Khớp design-compact | Không harvest CORE | **FAIL** |
| QA-04 | Real BFF GET `patrol/sessions/{id}` | Detail từ BFF | A10 listen OK · UI chưa chứng | **FAIL** (UI) |
| QA-05 | Empty/error/retry/loading PH-10 | Chrome đúng | Không PNG | **FAIL** |
| QA-06 | List row → push detail + Back | route_a | Không tới list/detail | **FAIL** |
| QA-TAB-01 | tabs:none | Không tab mới | Không chứng live | **FAIL** (cite) |

## Store Must × feature

| Case | Store | Result | Evidence |
|------|-------|--------|----------|
| A10-BFF | A10 · P11 | **PASS** | BFF :5202 health |
| A11-LAUNCH | A11 | **PASS** | `qa/screens/A11-LAUNCH.png` · 1320×2868 |
| A9-LOGIN | A9 · P10 | **PASS** (PNG) / **FAIL** (job) | Form VN · password trống sau input · không vào home |
| A3-CORE | A3 · A11 | **FAIL** · GAP-QA-STORE-01 | no PNG · Maestro stop @ `sc-home` |
| P6-CORE | P6 · P11 | **FAIL** · GAP-QA-STORE-03 | no PNG · Maestro stop @ `sc-home` |
| P6-CORE-2 | P6 | **FAIL** | no PNG |
| A4-IPAD | A4 | **DEFER** Phase 1 | — |

## E2E screenshots

method = `e2e runtime · yarn e2e-qa-mobile` · **1×** · `--ios-phase=phase1_iphone` · `--skip-start` · `--skip-build` · cases `A11-LAUNCH,A10-BFF,A9-LOGIN,A3-CORE,P6-CORE,P6-CORE-2` · store bundle `com.drvn.rmms.store`

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App gọi BFF | BFF :5202 listen | Health OK | **PASS** | — |
| A11-LAUNCH | Cold start iPhone | Guest/login readable | Login form RMMS | **PASS** | `A11-LAUNCH.png` |
| A9-LOGIN | Đăng nhập demo | Form → home | PNG form · pass trống · assert `sc-home` FAIL | **PASS**/job **FAIL** | `A9-LOGIN.png` |
| A3-CORE | `#sc-cuc-tuan-tuan-duong-detail` iPhone | Title + fields RO | not reached | **FAIL** · GAP-QA-STORE-01 | — |
| P6-CORE | detail Android | Title + fields RO | not reached | **FAIL** · GAP-QA-STORE-03 | — |
| P6-CORE-2 | Fold 2 Android | Không đen | not reached | **FAIL** | — |

CLI root: Maestro dual FAIL — after login taps, `id: sc-home` not visible · password field empty on post-assert shot · **GAP-QA-STORE-01** / **GAP-QA-STORE-03** · no CORE harvest · **GAP-MOB-E2E-VIS-01**. **Cấm** CLI/Maestro/xcodebuild/assemble lần 2 trong task. **Cấm** kill worker (**GAP-QA-E2E-KILL-01**).

## Align UX (Read CORE)

| Check | Result | Notes |
|-------|--------|-------|
| A3-CORE vs `#sc-cuc-tuan-tuan-duong-detail` iOS proto | **N/A** | thiếu CORE PNG · GAP-MOB-E2E-VIS-01 |
| P6-CORE vs Android proto | **N/A** | thiếu CORE PNG |
| End-user job Chi tiết tuần đường | **N/A** | chưa vào sheet RO · stuck login |
| A11/A9 visual (launch/login only) | Login chrome OK | Logo RMMS · form VN · không = feature Aligned |

## Gaps

| Gap | Severity | Repro |
|-----|----------|-------|
| GAP-QA-STORE-01 | Must | Maestro iOS stop @ assert `sc-home` · no A3-CORE PNG |
| GAP-QA-STORE-03 | Must | Maestro Android stop @ assert `sc-home` · no P6 PNG |
| GAP-MOB-E2E-VIS-01 | Must | Không CORE PNG → **cấm** visual Aligned |
| Login input (store) | Must | Password field empty after Maestro `Input text Linm@2026` · login không vào home |

## Notes

- Prior Dev dual PH-10 + builds PASS · Step 4b N/A · **không** re-claim Dev.
- Twin `hoat-dong-tuan-tuan-duong-detail` pending_confirm · **cấm** auto-start.
- Capture **skipped** after CLI FAIL · Pending capture khi queue xong (fix login store → home rồi re-QA · keep store bundle).
- `e2e-no-kill-worker`: không kill node/yarn/worker.
