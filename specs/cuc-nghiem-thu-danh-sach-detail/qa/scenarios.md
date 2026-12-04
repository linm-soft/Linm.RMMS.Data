# QA — Scenarios — cuc-nghiem-thu-danh-sach-detail

| Field | Value |
|-------|-------|
| feature | `cuc-nghiem-thu-danh-sach-detail` |
| this role | `qa` · `/agent-qa-mobile` |
| status | **failed** · verdict **FAIL** |
| packKind | **`sheet`** |
| taskId | `task_2eaf1f05` |
| e2eQa | **ON** · `yarn e2e-qa-mobile` **1×** · `ios_test_phase=phase1_iphone` · **A4-IPAD DEFER** |
| store_qa | **run_store** · capture **skip** (CLI FAIL · no CORE PNG) |
| e2e result | **ok:false** · A10-BFF **PASS** · A11/A9/A3/P6/P6-2 **not run** · error `Không có emulator adb · GAP-QA-E2E-MOB-02` |
| method | e2e runtime · yarn e2e-qa-mobile · **cấm** GenerateImage · **cấm** yarn e2e-qa / start:std / mfeStdUrl · **cấm** CLI lần 2 |
| align | `/review-align-ux-ios-android` · **N/A** (thiếu CORE PNG `qa/screens/{case}.png`) |
| API / BFF | host listen **:5101** + **:5202** · `--skip-start` · `--skip-build` · `--bundle-id/--package-name=com.drvn.rmms.store` |
| updatedAt | `2026-11-19T04:52:49.000Z` |

**Scope:** slug `cuc-nghiem-thu-danh-sach-detail` · `#sc-cuc-nghiem-thu-danh-sach-detail` · RO sheet GET `patrol/nghiem-thu/{id}` · hide-null 14. **Cấm** invent ERP.* / mfeStdUrl / write / scores / media.

## Verdict

**FAIL** · queue `failed` · next `qa_fail_rollback`

## VERIFY GATE

| Gate | Result |
|------|--------|
| API `:5101` healthy | **PASS** (`--skip-start` · docker Up) |
| Mobile.Bff `:5202` healthy | **PASS** (A10-BFF) |
| iOS sim iPhone 17 Pro Max | **Booted** · cases iOS **not reached** (CLI abort trước Maestro) |
| Android emulator adb | **FAIL** · `adb devices` empty tại CLI start · **GAP-QA-E2E-MOB-02** |
| `yarn e2e-qa-mobile` CLI | **FAIL** · `ok: false` · **1 run only** · AI-AutoCode cwd |
| Visual Aligned (Read CORE) | **N/A** · thiếu `qa/screens/A3-CORE.png` / `P6-CORE.png` |

## Device AC (slug only)

| ID | Scenario | Expect | Actual | Result |
|----|----------|--------|--------|--------|
| AC-CNTDD-01 | Cold start store app | Guest/home hoặc login readable | Không launch (abort @ emulator) | **FAIL** |
| AC-CNTDD-02 | Login → list → detail row | Title Chi tiết nghiệm thu · sheet RO | Không tới màn | **FAIL** |
| AC-CNTDD-03 | Fields 14 · hide-null | Khớp design-compact | Không harvest CORE | **FAIL** |
| AC-CNTDD-04 | Real BFF GET `patrol/nghiem-thu/{id}` | Detail từ BFF | A10 listen OK · UI chưa chứng | **FAIL** (UI) |
| AC-CNTDD-05 | Empty/error/retry/loading PH-10 | Chrome đúng | Không PNG | **FAIL** |
| AC-CNTDD-06 | Back → list | Pop list parent | Không PNG | **FAIL** |
| AC-CNTDD-07 | No write/scores/media/FAB | Sheet RO only | Không chứng live | **FAIL** (cite) |
| AC-CNTDD-08 | Dual iOS/Android parity | DES-MOB-ACCEPT-DETAIL | Không PNG CORE | **FAIL** |
| AC-CNTDD-09 | Twin reuse page | Shared sheet · pending_confirm | Không chứng | **FAIL** (cite) |
| AC-CNTDD-10 | tabs:none · map:none | Không tab/map | Không chứng live | **FAIL** (cite) |

## Store Must × feature

| Case | Store | Result | Evidence |
|------|-------|--------|----------|
| A10-BFF | A10 · P11 | **PASS** | BFF :5202 health |
| A11-LAUNCH | A11 | **FAIL** | not run · GAP-QA-E2E-MOB-02 |
| A9-LOGIN | A9 · P10 | **FAIL** | not run |
| A3-CORE | A3 · A11 | **FAIL** · GAP-QA-STORE-01 | no PNG |
| P6-CORE | P6 · P11 | **FAIL** · GAP-QA-STORE-03 | no PNG · no emulator |
| P6-CORE-2 | P6 | **FAIL** | no PNG |
| A4-IPAD | A4 | **DEFER** Phase 1 | — |

## E2E screenshots

method = `e2e runtime · yarn e2e-qa-mobile` · **1×** · `--ios-phase=phase1_iphone` · `--skip-start` · `--skip-build` · `--bundle-id/--package-name=com.drvn.rmms.store` · cases `A11-LAUNCH,A10-BFF,A9-LOGIN,A3-CORE,P6-CORE,P6-CORE-2`

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App gọi BFF | BFF :5202 listen | Health OK | **PASS** | — |
| A11-LAUNCH | Cold start iPhone | Guest/home | not reached | **FAIL** | — |
| A9-LOGIN | Đăng nhập demo | Form → home | not reached | **FAIL** | — |
| A3-CORE | `#sc-cuc-nghiem-thu-danh-sach-detail` iPhone | Title + fields RO hide-null | not reached | **FAIL** · GAP-QA-STORE-01 | — |
| P6-CORE | detail Android | Title + fields RO | no adb emulator | **FAIL** · GAP-QA-E2E-MOB-02 / GAP-QA-STORE-03 | — |
| P6-CORE-2 | Fold 2 Android | Không đen | not reached | **FAIL** | — |

CLI root (verbatim): `Không có emulator adb · GAP-QA-E2E-MOB-02` — abort sau A10-BFF; **cấm** CLI/Maestro/xcodebuild/assemble lần 2 trong task.

## Align UX (Read CORE)

| Check | Result | Notes |
|-------|--------|-------|
| A3-CORE vs `#sc-cuc-nghiem-thu-danh-sach-detail` iOS proto | **N/A** | thiếu CORE PNG · GAP-MOB-E2E-VIS-01 |
| P6-CORE vs Android proto | **N/A** | thiếu CORE PNG |
| End-user job Chi tiết nghiệm thu | **N/A** | chưa vào sheet RO |

## Gaps

| Gap | Severity | Repro |
|-----|----------|-------|
| GAP-QA-E2E-MOB-02 | Must | `adb devices` empty tại CLI start · abort trước Maestro |
| GAP-QA-STORE-01 | Must | Không harvest A11/A9/A3 · no CORE iOS PNG |
| GAP-QA-STORE-03 | Must | Không harvest P6 · no emulator |
| GAP-MOB-E2E-VIS-01 | Must | Không CORE PNG → **cấm** visual Aligned |

## T-QA-CUC-NGHIEM-THU-DANH-SACH-DETAIL

- Runtime e2e **ran** (not static-only) · **1× only**
- Store pack **incomplete** — **cấm** READY_TO_SUBMIT · **cấm** phase=review / completed
- Worker: **skip** capture · enqueue **qa_fail_rollback** / review-code path

## Handoff → rollback

| Field | Value |
|-------|-------|
| next | `qa_fail_rollback` · Pending capture khi queue xong |
| re-QA | Boot Pixel_2 AVD đến `adb device` + `boot_completed=1` ổn định rồi re-QA · **cấm** CLI lần 2 trong task này |
| store_capture | **skip** |
| queue | **failed** · **cấm** `completed` |
