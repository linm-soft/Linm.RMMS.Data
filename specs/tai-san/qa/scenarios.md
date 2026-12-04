# QA — Scenarios — tai-san

> Status: **FAIL** · e2e runtime `task_160b4df9` · 2026-11-19T13:36:56.000Z  
> method: `e2e runtime · yarn e2e-qa-mobile` · ios-phase=`phase1_iphone` · **1 run HARD**  
> **Cấm** re-run CLI / Maestro / xcodebuild / assemble trong task (e2e-runtime-mobile.md).

| | |
|--|--|
| Feature | `tai-san` |
| Title | [Mobile] Hub Tài sản — `/tai-san` |
| Role | `qa` · `/agent-qa-mobile` |
| packKind | `hub` |
| demo account | Auth seed (chưa tới A9) |
| BFF | host `:5202` healthy · A10 **PASS** |
| API | host `:5101` healthy · `--skip-start` |
| iOS dest | iPhone 17 Pro Max (Booted · UDID `518BFF77-0941-448B-8D37-67678F4506C7`) — chưa launch (early-stop) |
| Android | Pixel_2 — cold-boot + APK OK trước run · **adb trống** lúc CLI check |
| bundleId / package | `com.drvn.rmms.store` (CLI flags) |

**Scope:** slug `tai-san` · `#sc-tai-san` · peer cite asset-hub · **≠** cuc-tai-san. **Cấm** invent ERP.* / mfeStdUrl / start:std.

## Verdict

**FAIL** · queue `failed` · next `qa_fail_rollback` · store_capture=**skip**

## VERIFY GATE

| Gate | Result |
|------|--------|
| API `:5101` healthy | **PASS** (`--skip-start`) |
| Mobile.Bff `:5202` healthy | **PASS** (A10-BFF) |
| iOS sim launch / Maestro | **not run** (early-stop) |
| Android emulator adb @ CLI | **FAIL** · GAP-QA-E2E-MOB-02 |
| PNG harvest / store-px | **none** |
| `yarn e2e-qa-mobile` CLI | **FAIL** · `ok: false` · **1 run only** |
| Visual Aligned (Read CORE) | **N/A** · thiếu PNG · GAP-MOB-E2E-VIS-01 |

## Device AC (slug `tai-san` only)

| ID | Scenario | Expect | Actual | Result |
|----|----------|--------|--------|--------|
| QA-01 | Launch app iPhone → guest/login | App mở, không crash | Early-stop trước launch | **FAIL** |
| QA-02 | Login demo → hub `#sc-tai-san` | Title Tài sản · wallet Live | Không tới màn | **FAIL** |
| QA-03 | Wallet GAP-F-TS-01/02 | first route / Live totalCount · **cấm** «32» | Không PNG | **FAIL** |
| QA-04 | 5 tiles toast sibling · rowGis → ban-do | Toast VN · nav ban-do | Không capture | **FAIL** |
| QA-05 | Dual iOS/Android parity AH-02…AH-07 | Khớp design-compact | Không PNG CORE | **FAIL** |

## Store Must × feature

| Case | Store | Result | Evidence |
|------|-------|--------|----------|
| A10-BFF | A10 · P11 | **PASS** | BFF :5202 health |
| A11-LAUNCH | A11 | **FAIL** | early-stop · no PNG |
| A9-LOGIN | A9 · P10 | **FAIL** | not reached |
| A3-CORE | A3 · A11 | **FAIL** · GAP-QA-STORE-01 | not reached |
| P6-CORE | P6 · P11 | **FAIL** · GAP-QA-STORE-03 | GAP-QA-E2E-MOB-02 |
| P6-CORE-2 | P6 | **FAIL** | not reached |
| A4-IPAD | A4 | **DEFER** Phase 1 | — |

## E2E screenshots

Viewer: `/api/qldb/artifact?id=&rel=qa/scenarios.md` rewrite `screens/{caseId}.png`.

CLI **PASS** = Maestro + PNG không đen + store px. **Không** = khớp design. QA **Read** CORE vs prototype (`/review-align-ux-ios-android`). Ảnh thiếu → **GAP-MOB-E2E-VIS-01**.

method = `e2e runtime · yarn e2e-qa-mobile` · **1×** · `--ios-phase=phase1_iphone` · `--skip-start` · `--bundle-id=com.drvn.rmms.store` · `--package-name=com.drvn.rmms.store` · cases `A11-LAUNCH,A10-BFF,A9-LOGIN,A3-CORE,P6-CORE,P6-CORE-2`

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App gọi BFF | BFF :5202 listen | Health OK · step PASS | **PASS** | — |
| A11-LAUNCH | Cán bộ mở app trên iPhone | Guest/login entry, không đen | Early-stop **GAP-QA-E2E-MOB-02** | **FAIL** | — |
| A9-LOGIN | Đăng nhập demo | Form VN → home | not reached | **FAIL** | — |
| A3-CORE | Vào `#sc-tai-san` iPhone | Title + wallet + tiles + rowGis | no PNG · GAP-MOB-E2E-VIS-01 | **FAIL** | — |
| P6-CORE | Vào `#sc-tai-san` Android | Cùng việc trên Pixel 2 | adb empty @ CLI | **FAIL** | — |
| P6-CORE-2 | Fold 2 Android | Không đen | not reached | **FAIL** | — |

CLI JSON error (verbatim): `Không có emulator adb · GAP-QA-E2E-MOB-02`

## Root cause

- **GAP-QA-E2E-MOB-02** — CLI abort sau A10-BFF (`ok:false`). Pixel_2 đã cold-boot (`boot_completed=1`) + `com.drvn.rmms.store` installed trước run; **adb devices trống** khi CLI check device (emu drop mid/pre-check).
- Early-stop → A11/A9/A3/P6/P6-2 không chạy · **không** PNG CORE.
- **GAP-MOB-E2E-VIS-01** — thiếu CORE PNG → **cấm** PASS visual align.
- Docker API `:5101` + Mobile.BFF `:5202` healthy (A10 PASS) · **cấm** kill worker (**GAP-QA-E2E-KILL-01** avoided).
- Rollback: board **Pending capture** / `qa_fail_rollback` — giữ Pixel_2 adb stable rồi re-QA; **cấm** agent re-run trong task này.

## Align UX (Read CORE)

| Check | Result | Notes |
|-------|--------|-------|
| A3-CORE vs `#sc-tai-san` iOS proto | **N/A** | thiếu PNG · GAP-MOB-E2E-VIS-01 |
| P6-CORE vs `#sc-tai-san` Android proto | **N/A** | thiếu PNG |
| Title / wallet Live / end-user job | **N/A** | cán bộ chưa vào hub trên device E2E |

Zones: DES-MOB-TS `#sc-tai-san` · AH-02…AH-07 · guestGate  
reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san/ui/prototype/ios/index.html#sc-tai-san`  
reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san/ui/prototype/android/index.html#sc-tai-san`

## Notes

- Hub · BFF 3 GET proxy · Step 4b N/A · **cấm** mfeStdUrl / start:std / ERP.* / invent asset-hub · **≠** cuc-tai-san.
- `e2e-no-kill-worker`: không kill node/yarn/worker.
- Queue → **failed** · board **`qa_fail_rollback`** · store_capture=**skip** · review enqueue (worker) · Pending capture khi queue xong.
