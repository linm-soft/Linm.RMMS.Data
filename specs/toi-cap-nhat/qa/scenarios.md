# QA — Scenarios — toi-cap-nhat

> Status: **FAIL** · e2e runtime `task_f81065dc` · 2026-11-19T11:07:39.000Z  
> method: `e2e runtime · yarn e2e-qa-mobile` · ios-phase=`phase1_iphone` · **1 run HARD**  
> **Cấm** re-run CLI / Maestro / xcodebuild / assemble trong task (e2e-runtime-mobile.md).

| | |
|--|--|
| Feature | `toi-cap-nhat` |
| Title | [Mobile] Cập nhật thông tin — `/toi/cap-nhat` |
| Role | `qa` |
| packKind | `sheet` |
| demo account | Auth seed (chưa tới A9) |
| BFF | host `:5202` healthy · A10 **PASS** |
| API | host `:5101` healthy |
| iOS dest | iPhone 17 Pro Max (Booted · UDID `518BFF77-0941-448B-8D37-67678F4506C7`) — chưa launch (early-stop) |
| Android | Pixel_2 — cold-boot attempts trước run · **adb empty** tại CLI check (emu OOM/exit) |
| bundleId / package | `com.drvn.rmms.store` (CLI flags) |

## Verdict

fail

## Device AC (VN)

| # | Scenario | Expect | Actual | Result |
|---|----------|--------|--------|--------|
| 1 | Cán bộ mở sheet Cập nhật thông tin | Title + 3 TextField + primary | Không tới launch/capture | **FAIL** |
| 2 | Validate fullName* · email optional `@` | formError / enable btn | Không capture | **FAIL** |
| 3 | Dual PUT Auth+RMMS (404 OK) · toast → `/toi` | 200 · replace | Không capture | **FAIL** |
| 4 | Dirty leave DES kit | «Rời khỏi trang?» · Ở lại / Rời đi | Không capture | **FAIL** |
| 5 | Dual iOS/Android ME-INFO parity | `#infoSheet` khớp prototype | Không PNG CORE | **FAIL** |

## E2E screenshots

Viewer: `/api/qldb/artifact?id=&rel=qa/scenarios.md` rewrite `screens/{caseId}.png`.

CLI **PASS** = Maestro + PNG không đen + store px. **Không** = khớp design. QA **Read** CORE vs prototype · (`/review-align-ux-ios-android`). Ảnh thiếu → **GAP-MOB-E2E-VIS-01**.

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App/BFF khi mở sheet | BFF `:5202` listen | Health OK · step PASS | **PASS** | — |
| A11-LAUNCH | Cán bộ mở app trên iPhone | Màn khách/login đọc được | Không chạy · early-stop **GAP-QA-E2E-MOB-02** | **FAIL** | — |
| A9-LOGIN | Cán bộ đăng nhập | Form VN → vào feature | Không chạy (blocked) | **FAIL** | — |
| A3-CORE | Cán bộ vào `#infoSheet` iPhone | Sheet khớp prototype ME-INFO | Không PNG · **GAP-MOB-E2E-VIS-01** | **FAIL** | — |
| P6-CORE | Cán bộ vào sheet Android | Cùng việc trên Pixel 2 | `adb devices` trống · **GAP-QA-E2E-MOB-02** | **FAIL** | — |
| P6-CORE-2 | Fold còn lại Android | Không màn đen | Không PNG | **FAIL** | — |

## Root cause

| Gap | Severity | Notes |
|-----|----------|-------|
| GAP-QA-E2E-MOB-02 | blocker | CLI abort sau A10-BFF (`ok:false` · error `Không có emulator adb`). Pixel_2 cold-boot thử 3× trước run (memory/OOM → process exit); adb trống lúc CLI check. |
| GAP-MOB-E2E-VIS-01 | blocker | Thiếu CORE PNG → **cấm** PASS visual align. |

- Early-stop → A11/A9/A3/P6/P6-2 không chạy · **không** PNG CORE.
- Docker API `:5101` + Mobile.BFF `:5202` healthy (A10 PASS) · bundle flags `com.drvn.rmms.store` · **cấm** kill worker (**GAP-QA-E2E-KILL-01** avoided).
- Rollback hint: board **Pending capture** / `qa_fail_rollback` — giữ Pixel_2 adb stable (đủ RAM) rồi re-QA; **cấm** agent re-run trong task này.

## Align UX

- **blocked** — thiếu `qa/screens/A3-CORE.png` / `P6-CORE.png` → không Read CORE vs demo (`GAP-MOB-E2E-VIS-01`).
- Prototype: `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` · zone `#infoSheet` · DES-MOB-INFO · ME-INFO · S-TCN-01.
- Zones: pageTitle · fullName* · phone · email · btnSave · toastOk/formError · leaveModal.

## Notes

- Sheet · GET/PUT `auth/profile` · PUT `integration/users/me/profile` (404 OK) · Step 4b N/A · leave DES · peer me-profile **không** overwrite · **cấm** mfeStdUrl / start:std / ERP.* · store_capture=**skip** (FAIL default).
