# QA — Scenarios — giam-sat-tai-san

> Status: **FAIL** · e2e runtime `task_56ce0c54` · 2026-11-20T02:19:24.000Z  
> method: `e2e runtime · yarn e2e-qa-mobile` · ios-phase=`phase1_iphone` · **1 run HARD**  
> **Cấm** re-run CLI / Maestro / xcodebuild / assemble trong task (e2e-runtime-mobile.md).

| | |
|--|--|
| Feature | `giam-sat-tai-san` |
| Title | [Mobile] Giám sát tài sản — `/giam-sat/tai-san` |
| Role | `qa` · `/agent-qa-mobile` |
| packKind | `hub` |
| demo account | Auth seed (chưa tới A9) |
| BFF | host `:5202` healthy · A10 **PASS** |
| API | host `:5101` healthy · `--skip-start` |
| iOS dest | sim 6.9" iPhone 17 Pro Max Booted · **not reached** (early-stop) |
| Android | **FAIL** · adb empty · GAP-QA-E2E-MOB-02 |
| bundleId / package | `com.drvn.rmms.store` |

**Scope:** slug `giam-sat-tai-san` · `#sc-supervise-asset-dash` · GSTS-00…07 · guestGate · GET `gis/summary-by-type`. **Cấm** invent ERP.* / mfeStdUrl / start:std / fake counts / CRUD.

## Verdict

**FAIL** · queue `failed` · next `qa_fail_rollback` · store_capture=**skip**

## VERIFY GATE

| Gate | Result |
|------|--------|
| API `:5101` healthy | **PASS** (`--skip-start`) |
| Mobile.Bff `:5202` healthy | **PASS** (A10-BFF) |
| iOS simctl launch | **not reached** (early-stop after A10) |
| Android emulator / Maestro | **FAIL** · `Không có emulator adb · GAP-QA-E2E-MOB-02` |
| PNG harvest / store-px | **none** |
| `yarn e2e-qa-mobile` CLI | **FAIL** · `ok: false` · **1 run only** |
| Visual Aligned (Read CORE) | **N/A** · thiếu PNG · GAP-MOB-E2E-VIS-01 |

## Device AC (slug `giam-sat-tai-san` only)

| ID | Scenario | Expect | Actual | Result |
|----|----------|--------|--------|--------|
| QA-01 | Cold start guest → login | App mở home | early-stop adb | **FAIL** |
| QA-02 | Login → Giám sát → Tài sản hub | `#sc-supervise-asset-dash` | Không tới màn | **FAIL** |
| QA-03 | Live total + typeRow LABEL-01 | GET gis/summary-by-type | Không PNG | **FAIL** |
| QA-04 | typeRow → list?type= · segMap → ban-do | Cite siblings | Không capture | **FAIL** |
| QA-05 | Dual iOS/Android GSTS parity | Khớp design-compact | Không PNG CORE | **FAIL** |

## Store Must × feature

| Case | Store | Result | Evidence |
|------|-------|--------|----------|
| A10-BFF | A10 · P11 | **PASS** | BFF :5202 health |
| A11-LAUNCH | A11 | **FAIL** | early-stop · GAP-QA-E2E-MOB-02 |
| A9-LOGIN | A9 · P10 | **FAIL** | not reached |
| A3-CORE | A3 · A11 | **FAIL** · GAP-QA-STORE-01 | no PNG |
| P6-CORE | P6 · P11 | **FAIL** · GAP-QA-STORE-03 | no emulator adb |
| P6-CORE-2 | P6 | **FAIL** | not reached |
| A4-IPAD | A4 | **DEFER** Phase 1 | — |

## E2E screenshots

Viewer: `/api/qldb/artifact?id=&rel=qa/scenarios.md` rewrite `screens/{caseId}.png`.

CLI **PASS** = Maestro + PNG không đen + store px. **Không** = khớp design. QA **Read** CORE vs prototype (`/review-align-ux-ios-android`). Ảnh thiếu → **GAP-MOB-E2E-VIS-01**.

method = `e2e runtime · yarn e2e-qa-mobile` · **1×** · `--skip-start` · `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` · cases `A11-LAUNCH,A10-BFF,A9-LOGIN,A3-CORE,P6-CORE,P6-CORE-2`

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App gọi BFF | BFF :5202 listen | Health OK · step PASS | **PASS** | — |
| A11-LAUNCH | Cán bộ mở app iPhone | Guest home | early-stop | **FAIL** | — |
| A9-LOGIN | Đăng nhập demo | Form → home | not reached | **FAIL** | — |
| A3-CORE | Vào `#sc-supervise-asset-dash` iPhone | Title + total + typeRow | no PNG · GAP-MOB-E2E-VIS-01 | **FAIL** | — |
| P6-CORE | Hub Android | Cùng việc trên Pixel | `Không có emulator adb` | **FAIL** | — |
| P6-CORE-2 | Fold 2 Android | Không đen | not reached | **FAIL** | — |

CLI JSON error (verbatim): `Không có emulator adb · GAP-QA-E2E-MOB-02`

## Root cause

- **GAP-QA-E2E-MOB-02** — CLI abort sau A10-BFF (`ok:false`). `adb devices` empty tại runtime; Pixel_2 start rồi die (host RAM pressure) trước khi CLI chạy.
- Early-stop → A11/A9/A3/P6/P6-2 không harvest · **không** PNG CORE.
- **GAP-MOB-E2E-VIS-01** — thiếu CORE PNG → **cấm** PASS visual align.
- Docker API `:5101` + Mobile.BFF `:5202` healthy (A10 PASS) · **cấm** kill worker (**GAP-QA-E2E-KILL-01** avoided).
- Rollback: board **Pending capture** / `qa_fail_rollback` — re-QA khi Pixel_2 adb ổn; **cấm** agent re-run trong task này.

## Align UX (Read CORE)

| Check | Result | Notes |
|-------|--------|-------|
| A3-CORE vs `#sc-supervise-asset-dash` iOS proto | **N/A** | thiếu PNG · GAP-MOB-E2E-VIS-01 |
| P6-CORE vs `#sc-supervise-asset-dash` Android proto | **N/A** | thiếu PNG |
| Title / total / typeRow / end-user job | **N/A** | cán bộ chưa vào hub trên device E2E |

Zones: DES-MOB-GSTS `#sc-supervise-asset-dash` · GSTS-00…07 · guestGate  
reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tai-san/ui/prototype/ios/index.html#sc-supervise-asset-dash`  
reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tai-san/ui/prototype/android/index.html#sc-supervise-asset-dash`

## Notes

- CLI JSON: `ok:false` · steps chỉ `A10-BFF=PASS` · error no emulator adb.
- **Cấm** rerun Maestro / xcodebuild / assemble trong task này.
- Next: queue `failed` → board `qa_fail_rollback` · Pending capture khi queue xong · worker skip capture (default) → review code.

<!-- Version meta: skillId=agent-qa-mobile skillVersion=2026.11.18.1 schemaVersion=1 rulesVersion=2026.11.15.2 versionGate=rechecked -->
