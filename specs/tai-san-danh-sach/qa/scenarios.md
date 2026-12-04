# QA — Scenarios — tai-san-danh-sach

> Status: **FAIL** · e2e runtime `task_5a03726f` · 2026-11-19T14:12:33.000Z  
> method: `e2e runtime · yarn e2e-qa-mobile` · ios-phase=`phase1_iphone` · **1 run HARD**  
> **Cấm** re-run CLI / Maestro / xcodebuild / assemble trong task (e2e-runtime-mobile.md).

| | |
|--|--|
| Feature | `tai-san-danh-sach` |
| Title | [Mobile] Danh sách tài sản — `/tai-san/danh-sach` |
| Role | `qa` · `/agent-qa-mobile` |
| packKind | `list` |
| demo account | Auth seed (chưa tới A9) |
| BFF | host `:5202` healthy · A10 **PASS** |
| API | host `:5101` healthy · `--skip-start` |
| iOS dest | sim 6.9" · launch **FAIL** |
| Android | not reached (early-stop) |
| bundleId / package | default `org.linmsoft.rmms` (CLI) |

**Scope:** slug `tai-san-danh-sach` · `#sc-tai-san-danh-sach` · hub `#sc-tai-san` · `#tile-list` · alias `/asset/list`. **Cấm** invent ERP.* / mfeStdUrl / start:std / demoItems / CRUD.

## Verdict

**FAIL** · queue `failed` · next `qa_fail_rollback` · store_capture=**skip**

## VERIFY GATE

| Gate | Result |
|------|--------|
| API `:5101` healthy | **PASS** (`--skip-start`) |
| Mobile.Bff `:5202` healthy | **PASS** (A10-BFF) |
| iOS simctl launch | **FAIL** · GAP-QA-E2E-MOB-01 |
| Android emulator / Maestro | **not run** (early-stop) |
| PNG harvest / store-px | **none** |
| `yarn e2e-qa-mobile` CLI | **FAIL** · `ok: false` · **1 run only** |
| Visual Aligned (Read CORE) | **N/A** · thiếu PNG · GAP-MOB-E2E-VIS-01 |

## Device AC (slug `tai-san-danh-sach` only)

| ID | Scenario | Expect | Actual | Result |
|----|----------|--------|--------|--------|
| QA-01 | Cold start guest → login | App mở `#sc-home` | simctl launch FAIL | **FAIL** |
| QA-02 | Login → `#tile-asset` → `#sc-tai-san` → `#tile-list` | List `#sc-tai-san-danh-sach` | Không tới màn | **FAIL** |
| QA-03 | Search AL-03 + rows pageSize 50 | Debounce GET · row-asset-0 | Không PNG | **FAIL** |
| QA-04 | Detail `?id=` RO + pin ban-do | Readonly · pin disable !coords | Không capture | **FAIL** |
| QA-05 | Dual iOS/Android parity AL-03…AL-13 | Khớp design-compact | Không PNG CORE | **FAIL** |

## Store Must × feature

| Case | Store | Result | Evidence |
|------|-------|--------|----------|
| A10-BFF | A10 · P11 | **PASS** | BFF :5202 health |
| A11-LAUNCH | A11 | **FAIL** | simctl launch · no PNG |
| A9-LOGIN | A9 · P10 | **FAIL** | not reached |
| A3-CORE | A3 · A11 | **FAIL** · GAP-QA-STORE-01 | not reached |
| P6-CORE | P6 · P11 | **FAIL** · GAP-QA-STORE-03 | early-stop |
| P6-CORE-2 | P6 | **FAIL** | not reached |
| A4-IPAD | A4 | **DEFER** Phase 1 | — |

## E2E screenshots

Viewer: `/api/qldb/artifact?id=&rel=qa/scenarios.md` rewrite `screens/{caseId}.png`.

CLI **PASS** = Maestro + PNG không đen + store px. **Không** = khớp design. QA **Read** CORE vs prototype (`/review-align-ux-ios-android`). Ảnh thiếu → **GAP-MOB-E2E-VIS-01**.

method = `e2e runtime · yarn e2e-qa-mobile` · **1×** · `--skip-start` · cases `A11-LAUNCH,A10-BFF,A9-LOGIN,A3-CORE,P6-CORE,P6-CORE-2`

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App gọi BFF | BFF :5202 listen | Health OK · step PASS | **PASS** | — |
| A11-LAUNCH | Cán bộ mở app trên iPhone | Guest `#sc-home` | `simctl launch FAIL` FBSOpenApplicationServiceErrorDomain code=4 · `org.linmsoft.rmms` | **FAIL** | — |
| A9-LOGIN | Đăng nhập demo | Form → home | not reached | **FAIL** | — |
| A3-CORE | Vào `#sc-tai-san-danh-sach` iPhone | Title + search + rows | no PNG · GAP-MOB-E2E-VIS-01 | **FAIL** | — |
| P6-CORE | Vào list Android | Cùng việc trên Pixel | early-stop | **FAIL** | — |
| P6-CORE-2 | Fold 2 Android | Không đen | not reached | **FAIL** | — |

CLI JSON error (verbatim): `simctl launch FAIL: An error was encountered processing the command (domain=FBSOpenApplicationServiceErrorDomain, code=4): Simulator device failed to launch org.linmsoft.rmms.`

## Root cause

- **GAP-QA-E2E-MOB-01** — CLI abort sau A10-BFF (`ok:false`). Default bundle `org.linmsoft.rmms` không launch trên sim (peer features dùng `com.drvn.rmms.store`).
- Early-stop → A11/A9/A3/P6/P6-2 không harvest · **không** PNG CORE.
- **GAP-MOB-E2E-VIS-01** — thiếu CORE PNG → **cấm** PASS visual align.
- Docker API `:5101` + Mobile.BFF `:5202` healthy (A10 PASS) · **cấm** kill worker (**GAP-QA-E2E-KILL-01** avoided).
- Maestro flows written: `qa/e2e/ios.yaml` · `android.yaml` · `CLICKABLES.md` (chưa execute).
- Rollback: board **Pending capture** / `qa_fail_rollback` — re-QA với `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store`; **cấm** agent re-run trong task này.

## Align UX (Read CORE)

| Check | Result | Notes |
|-------|--------|-------|
| A3-CORE vs `#sc-tai-san-danh-sach` iOS proto | **N/A** | thiếu PNG · GAP-MOB-E2E-VIS-01 |
| P6-CORE vs `#sc-tai-san-danh-sach` Android proto | **N/A** | thiếu PNG |
| Title / search / rows / end-user job | **N/A** | cán bộ chưa vào list trên device E2E |

Zones: DES-MOB-ASSET-LIST `#sc-tai-san-danh-sach` · AL-03…AL-13 · guestGate  
reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-danh-sach/ui/prototype/ios/index.html#sc-tai-san-danh-sach`  
reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-danh-sach/ui/prototype/android/index.html#sc-tai-san-danh-sach`

## Notes

- CLI JSON: `ok:false` · steps chỉ `A10-BFF=PASS` · error simctl launch.
- **Cấm** rerun Maestro / xcodebuild / assemble trong task này.
- Next: queue `failed` → board `qa_fail_rollback` · Pending capture khi queue xong.

<!-- Version meta: skillId=agent-qa-mobile skillVersion=2026.11.18.1 schemaVersion=1 rulesVersion=2026.11.15.2 versionGate=rechecked -->
