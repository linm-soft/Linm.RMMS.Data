# QA — Scenarios — toi-doi-mat-khau

> Status: **FAIL** · e2e runtime `task_d988df40` · 2026-11-19T09:07:13.000Z  
> method: `e2e runtime · yarn e2e-qa-mobile` · ios-phase=`phase1_iphone` · **1 run HARD**  
> **Cấm** re-run CLI / Maestro / xcodebuild / assemble trong task (e2e-runtime-mobile.md).

| | |
|--|--|
| Feature | `toi-doi-mat-khau` |
| Title | [Mobile] Đổi mật khẩu — `/toi/doi-mat-khau` |
| Role | `qa` |
| packKind | `sheet` |
| demo account | Auth seed (chưa tới A9) |
| BFF | host `:5202` healthy · A10 **PASS** |
| API | host `:5101` healthy |
| iOS dest | iPhone 17 Pro Max (Booted · UDID `518BFF77-0941-448B-8D37-67678F4506C7`) — chưa launch (early-stop) |
| Android | Pixel_2 — cold-boot OK + `com.drvn.rmms.store` installed trước run · **adb empty** tại CLI check |
| bundleId / package | `com.drvn.rmms.store` (CLI flags) |

## Device AC (VN)

| # | Scenario | Expect | Actual | Result |
|---|----------|--------|--------|--------|
| 1 | Cán bộ mở sheet Đổi mật khẩu | Title + 3 SecureField + rules + primary | Không tới launch/capture | **FAIL** |
| 2 | Validate policy ≥6 + digit · confirm local | ruleLength/Digit/Match idle/ok/bad | Không capture | **FAIL** |
| 3 | POST auth/change-password · toast → `/toi` | 200 · session giữ · replace | Không capture | **FAIL** |
| 4 | Dirty leave DES kit | «Rời khỏi trang?» · Ở lại / Rời đi | Không capture | **FAIL** |
| 5 | Dual iOS/Android ME-PASSWORD parity | `#passwordSheet` khớp prototype | Không PNG CORE | **FAIL** |

## E2E screenshots

Viewer: `/api/qldb/artifact?id=&rel=qa/scenarios.md` rewrite `screens/{caseId}.png`.

CLI **PASS** = Maestro + PNG không đen + store px. **Không** = khớp design. QA **Read** CORE vs prototype · (`/review-align-ux-ios-android`). Ảnh thiếu → **GAP-MOB-E2E-VIS-01**.

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App/BFF khi mở sheet | BFF `:5202` listen | Health OK · step PASS | **PASS** | — |
| A11-LAUNCH | Cán bộ mở app trên iPhone | Màn khách/login đọc được | Không chạy · early-stop **GAP-QA-E2E-MOB-02** | **FAIL** | — |
| A9-LOGIN | Cán bộ đăng nhập | Form VN → vào feature | Không chạy (blocked) | **FAIL** | — |
| A3-CORE | Cán bộ vào `#passwordSheet` iPhone | Sheet khớp prototype ME-PASSWORD | Không PNG · **GAP-MOB-E2E-VIS-01** | **FAIL** | — |
| P6-CORE | Cán bộ vào sheet Android | Cùng việc trên Pixel 2 | `adb devices` trống · **GAP-QA-E2E-MOB-02** | **FAIL** | — |
| P6-CORE-2 | Fold còn lại Android | Không màn đen | Không PNG | **FAIL** | — |

## Root cause

- **GAP-QA-E2E-MOB-02** — CLI abort sau A10-BFF (`ok:false` · error `Không có emulator adb`). Pixel_2 đã cold-boot + `boot_completed=1` + package installed trước run; adb mất khi CLI check device (post-run `adb devices` cũng trống).
- Early-stop → A11/A9/A3/P6/P6-2 không chạy · **không** PNG CORE.
- **GAP-MOB-E2E-VIS-01** — thiếu CORE PNG → **cấm** PASS visual align.
- Docker API `:5101` + Mobile.BFF `:5202` healthy (A10 PASS) · bundle flags `com.drvn.rmms.store` · **cấm** kill worker (**GAP-QA-E2E-KILL-01** avoided).
- Rollback hint: board **Pending capture** / `qa_fail_rollback` — giữ Pixel_2 adb stable rồi re-QA; **cấm** agent re-run trong task này.

## Align UX

- **blocked** — thiếu `qa/screens/A3-CORE.png` / `P6-CORE.png` → không Read CORE vs demo (`GAP-MOB-E2E-VIS-01`).
- Prototype: `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` · zone `#passwordSheet` · DES-MOB-PASSWORD · ME-PASSWORD.
- Zones: pageTitle · currentPassword · newPassword · againPassword · ruleLength/Digit/Match · showPass · btnSave · toastOk/formError · leaveModal.

## Notes

- Sheet · POST `auth/change-password` · Step 4b N/A · leave DES · peer me-profile **không** overwrite · **cấm** mfeStdUrl / start:std / ERP.* · store_capture=**skip** (FAIL default).
