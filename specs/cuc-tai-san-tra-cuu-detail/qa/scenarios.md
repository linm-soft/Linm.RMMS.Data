# QA — Scenarios — cuc-tai-san-tra-cuu-detail

| Field | Value |
|-------|-------|
| feature | `cuc-tai-san-tra-cuu-detail` |
| this role | `qa` · `/agent-qa-mobile` |
| status | **blocked** · verdict **FAIL** |
| packKind | **`sheet`** |
| taskId | `task_0245ad37` |
| e2eQa | **ON** · `yarn e2e-qa-mobile` **1×** · `ios_test_phase=phase1_iphone` · **A4-IPAD DEFER** |
| store_qa | **run_store** · capture **skip** (CLI FAIL · no CORE PNG) |
| e2e result | **ok:false** · A10-BFF **PASS** · A11/A9/A3/P6/P6-2 **not run** · error `Không có emulator adb · GAP-QA-E2E-MOB-02` |
| method | e2e runtime · yarn e2e-qa-mobile · **cấm** GenerateImage · **cấm** yarn e2e-qa / start:std / mfeStdUrl · **cấm** CLI lần 2 |
| align | `/review-align-ux-ios-android` · **N/A** (thiếu CORE PNG `qa/screens/{case}.png`) |
| API / BFF | host listen **:5101** + **:5202** · `--skip-start` · `--skip-build` · `--bundle-id/--package-name=com.drvn.rmms.store` |
| updatedAt | `2026-11-19T06:55:30.000Z` |

**Scope:** slug `cuc-tai-san-tra-cuu-detail` · `#sc-cuc-tai-san-tra-cuu-detail` · RO sheet GET `asset/road-assets/{id}`. **Cấm** invent ERP.* / mfeStdUrl / write / embed map.

## Verdict

**FAIL** · queue `failed` · next `qa_fail_rollback`

## VERIFY GATE

| Gate | Result |
|------|--------|
| API `:5101` healthy | **PASS** (`--skip-start` · docker Up) |
| Mobile.Bff `:5202` healthy | **PASS** (A10-BFF) |
| iOS sim iPhone 17 Pro Max | **Booted** · cases iOS **not reached** (CLI abort trước Maestro) |
| Android emulator adb | **FAIL** · `adb devices` empty · **GAP-QA-E2E-MOB-02** |
| `yarn e2e-qa-mobile` CLI | **FAIL** · `ok: false` · **1 run only** · AI-AutoCode cwd |
| Visual Aligned (Read CORE) | **N/A** · thiếu `qa/screens/A3-CORE.png` / `P6-CORE.png` |

## Device AC (slug only)

| ID | Scenario | Expect | Actual | Result |
|----|----------|--------|--------|--------|
| QA-01 | Cold start store app | Guest/home hoặc login readable | Không launch (abort @ emulator) | **FAIL** |
| QA-02 | Login demo → list → detail | Title Chi tiết tài sản · fields RO | Không tới màn | **FAIL** |
| QA-03 | Fields Mã/Tên/Loại/Tuyến/KM/… · hide-null | Khớp design-compact | Không harvest CORE | **FAIL** |
| QA-04 | Real BFF GET `asset/road-assets/{id}` | Detail từ BFF | A10 listen OK · UI chưa chứng | **FAIL** (UI) |
| QA-05 | pinMap enable khi coords · disabled !coords | Primary CTA | Không PNG | **FAIL** |
| QA-06 | Empty/error/retry/loading PH-10 | Chrome đúng | Không PNG | **FAIL** |
| QA-TAB-01 | tabs:none | Không tab mới | Không chứng live | **FAIL** (cite) |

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

method = `e2e runtime · yarn e2e-qa-mobile` · **1×** · `--ios-phase=phase1_iphone` · `--skip-start` · `--skip-build` · cases `A11-LAUNCH,A10-BFF,A9-LOGIN,A3-CORE,P6-CORE,P6-CORE-2`

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App gọi BFF | BFF :5202 listen | Health OK | **PASS** | — |
| A11-LAUNCH | Cold start iPhone | Guest/home | not reached | **FAIL** | — |
| A9-LOGIN | Đăng nhập demo | Form → home | not reached | **FAIL** | — |
| A3-CORE | `#sc-cuc-tai-san-tra-cuu-detail` iPhone | Title + fields RO | not reached | **FAIL** · GAP-QA-STORE-01 | — |
| P6-CORE | detail Android | Title + fields RO | no adb emulator | **FAIL** · GAP-QA-E2E-MOB-02 / GAP-QA-STORE-03 | — |
| P6-CORE-2 | Fold 2 Android | Không đen | not reached | **FAIL** | — |

CLI root (verbatim): `Không có emulator adb · GAP-QA-E2E-MOB-02` — abort sau A10-BFF; **cấm** CLI/Maestro/xcodebuild/assemble lần 2 trong task.

## Align UX (Read CORE)

| Check | Result | Notes |
|-------|--------|-------|
| A3-CORE vs `#sc-cuc-tai-san-tra-cuu-detail` iOS proto | **N/A** | thiếu CORE PNG · GAP-MOB-E2E-VIS-01 |
| P6-CORE vs Android proto | **N/A** | thiếu CORE PNG |
| End-user job Chi tiết tài sản | **N/A** | chưa vào sheet RO |

## Gaps

| Gap | Severity | Repro |
|-----|----------|-------|
| GAP-QA-E2E-MOB-02 | Must | `adb devices` empty · CLI abort trước Maestro iOS/Android |
| GAP-QA-STORE-01 | Must | Không harvest A11/A9/A3 · no CORE iOS PNG |
| GAP-QA-STORE-03 | Must | Không harvest P6 · no emulator |
| GAP-MOB-E2E-VIS-01 | Must | Không CORE PNG → **cấm** visual Aligned |

## T-QA-CUC-TAI-SAN-TRA-CUU-DETAIL

- Runtime e2e **ran** (not static-only) · **1× only**
- Store pack **incomplete** — **cấm** READY_TO_SUBMIT · **cấm** phase=review / completed
- Worker: **skip** capture · enqueue **qa_fail_rollback** / review-code path

## Handoff → rollback

| Field | Value |
|-------|-------|
| next | `qa_fail_rollback` · boot Pixel_2 (hoặc AVD online) → re-QA `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store --skip-start` |
| store_capture | **skip** (default FAIL) |
| completed | **cấm** |
