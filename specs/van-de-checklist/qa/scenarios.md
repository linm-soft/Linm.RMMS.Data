# QA — Scenarios — van-de-checklist

> Status: **FAIL** · e2e runtime `task_061d5cbb` · 2026-11-20T09:53:47.000Z  
> method: `e2e runtime · yarn e2e-qa-mobile` · ios-phase=`phase1_iphone` · **1 run HARD**  
> **Cấm** re-run CLI / Maestro / xcodebuild / assemble trong task (e2e-runtime-mobile.md).

| | |
|--|--|
| Feature | `van-de-checklist` |
| Title | [Mobile] Mẫu kiểm tra theo loại tài sản — `/van-de/checklist` |
| Role | `qa` |
| packKind | `sheet` |
| demo account | Auth seed (chưa tới A9) |
| BFF | host `:5202` healthy · A10 **PASS** |
| API | host `:5101` healthy |
| iOS dest | iPhone 17 Pro Max (Booted · UDID `518BFF77-0941-448B-8D37-67678F4506C7`) — launch FAIL |
| Android | adb **empty** · CLI abort trước P6 |
| bundleId / package | CLI default `org.linmsoft.rmms` — **not installed** on sim |

## Device AC (VN)

| # | Scenario | Expect | Actual | Result |
|---|----------|--------|--------|--------|
| 1 | Cán bộ mở sheet INC-CFG từ van-de | `#incCfgPage` · pick→tabs/lines · DES-MOB-INC-CFG | Không tới launch/capture | **FAIL** |
| 2 | Chọn loại TS · CRUD tab/line · confirm · Admin xóa | GET asset-types/checklist · POST/PATCH/DELETE | Không capture | **FAIL** |
| 3 | Search fold VN · empty/fail/admin=0 · errorBanner | Proto query states · no invent ERP.* | Không capture | **FAIL** |
| 4 | Dual iOS/Android parity | Zones khớp dual proto DES-MOB-INC-CFG | Không PNG CORE | **FAIL** |

## E2E screenshots

Viewer: `/api/qldb/artifact?id=&rel=qa/scenarios.md` rewrite `screens/{caseId}.png`.

CLI **PASS** = Maestro + PNG không đen + store px. **Không** = khớp design. QA **Read** CORE vs prototype · (`/review-align-ux-ios-android`). Ảnh thiếu → **GAP-MOB-E2E-VIS-01**.

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App/BFF khi mở checklist | BFF `:5202` listen | Health OK · step PASS · store A10/P11 | **PASS** | — |
| A11-LAUNCH | Cán bộ mở app trên iPhone | Màn khách/login đọc được | `simctl launch` FAIL · `org.linmsoft.rmms` · **GAP-QA-E2E-MOB-02** | **FAIL** | — |
| A9-LOGIN | Cán bộ đăng nhập | Form VN → vào feature | Không chạy (blocked) | **FAIL** | — |
| A3-CORE | Cán bộ vào `#incCfgPage` iPhone | Sheet khớp prototype | Không PNG · **GAP-MOB-E2E-VIS-01** | **FAIL** | — |
| P6-CORE | Cán bộ vào sheet Android | Cùng việc trên emulator | Early-stop · **GAP-QA-E2E-MOB-02** | **FAIL** | — |
| P6-CORE-2 | Fold còn lại Android | Không màn đen | Không PNG | **FAIL** | — |

## Root cause

- **GAP-QA-E2E-MOB-02** — CLI abort sau A10-BFF (`ok:false` · `simctl launch FAIL` · FBSOpenApplicationServiceErrorDomain code=4 · bundle `org.linmsoft.rmms` **not installed** on booted iPhone 17 Pro Max). `com.drvn.rmms.store` có trên sim nhưng không phải bundle CLI default. adb devices **empty** (không emulator).
- Early-stop → A9/A3/P6/P6-2 không capture · **không** PNG CORE dưới `qa/screens/`.
- **GAP-MOB-E2E-VIS-01** — thiếu CORE PNG → **cấm** PASS visual align (`/review-align-ux-ios-android` blocked).
- Docker API `:5101` + Mobile.BFF `:5202` healthy (A10 PASS) · **cấm** kill worker (**GAP-QA-E2E-KILL-01** avoided).
- Rollback hint: board **Pending capture** / `qa_fail_rollback` — align CLI bundle ↔ `com.drvn.rmms.store` (hoặc cài `org.linmsoft.rmms`) + Pixel emulator adb rồi re-QA; **cấm** agent re-run trong task này.

## Align UX

- **blocked** — thiếu `qa/screens/A3-CORE.png` / `P6-CORE.png` → không Read CORE vs demo (`GAP-MOB-E2E-VIS-01`).
- Prototype: `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` · zones `#incCfgPage` · DES-MOB-INC-CFG · `#assetSearch` · `#assetPickList` · `#tabs` · `#checklist` · `#checklist-confirm` · `#errorBanner` · `#btnAddTab` · `#btnAddLine`.

## Notes

- Sheet · BY-URL `/van-de/checklist` · entry van-de btnChecklist · Step 4b N/A · **cấm** mfeStdUrl / start:std / ERP.*.
- `e2e-no-kill-worker`: không kill node/yarn/worker.
- Queue task **completed** (role done · FAIL verdict) · store_capture=**skip** · Pending capture `cap_task_061d5cbb` · review pending.
- CLI 1×: `--feature=van-de-checklist --cases=A11-LAUNCH,A10-BFF,A9-LOGIN,A3-CORE,P6-CORE,P6-CORE-2 --skip-start` (packet flags · no 2nd run).

## Verdict

**FAIL** · e2eQa ×1 · A10 PASS · A11/A9/A3/P6 FAIL · no CORE PNG · DoR visual **không PASS** · capture skip · next: Pending capture / review code.
