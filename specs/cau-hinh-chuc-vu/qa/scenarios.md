# QA — Scenarios — cau-hinh-chuc-vu

> Status: **FAIL** · e2e runtime `task_66270184` · 2026-11-19T18:48:45.000Z  
> method: `e2e runtime · yarn e2e-qa-mobile` · ios-phase=`phase1_iphone` · `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store`  
> **Cấm** re-run CLI / Maestro / xcodebuild / assemble trong task (e2e-runtime-mobile.md · 1 lần HARD).

| | |
|--|--|
| Feature | `cau-hinh-chuc-vu` |
| Title | [Mobile] Cấu hình chức vụ |
| Role | `qa` |
| packKind | `sheet` |
| demo account | Auth seed `linm-soft` (chưa tới A9) |
| BFF | `:5202` listen · A10 **PASS** |
| API | `:5101` listen |
| iOS dest | iPhone 17 Pro Max (Booted) |
| Android | Pixel_2 — **adb empty tại lúc CLI** |

## Device AC (VN)

| # | Scenario | Expect | Actual | Result |
|---|----------|--------|--------|--------|
| 1 | Cán bộ LinmSoft mở `#chucVuPage` từ Me | Title + search + list + add | Không tới launch/capture (no adb) | **FAIL** |
| 2 | Search / add / edit POST\|PUT | Form + validation + offline block | Không capture | **FAIL** |
| 3 | Dual iOS/Android parity | `#chucVuPage` · `#listPane` · `#formPane` | Không PNG CORE | **FAIL** |
| 4 | Gate LinmSoft `#meChucVu` | Row hiện với seed linm-soft | Không capture | **FAIL** |

## E2E screenshots

Viewer: `/api/qldb/artifact?id=&rel=qa/scenarios.md` rewrite `screens/{caseId}.png`.

CLI **PASS** = Maestro + PNG không đen + store px + ảnh không trùng case khác. **Không** = khớp design. QA **Read** CORE vs prototype · title · tính năng · việc cán bộ (`/review-align-ux-ios-android`). Ảnh đen → **GAP-MOB-E2E-BLANK-01**. Bỏ vision → **GAP-MOB-E2E-VIS-01**.

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App/BFF khi mở sheet | BFF `:5202` listen | Health 200 · step PASS | **PASS** | — |
| A11-LAUNCH | Cán bộ mở app trên iPhone | Màn khách/home đọc được | Không chạy — CLI dừng sớm | **FAIL** | — |
| A9-LOGIN | Cán bộ đăng nhập | Form VN → Me → chức vụ | Không chạy (blocked) | **FAIL** | — |
| A3-CORE | Cán bộ vào `#chucVuPage` iPhone | Title + list/search khớp prototype | Không PNG · **GAP-MOB-E2E-VIS-01** | **FAIL** | — |
| P6-CORE | Cán bộ vào sheet Android | Cùng việc trên Pixel 2 | `Không có emulator adb · GAP-QA-E2E-MOB-02` | **FAIL** | — |
| P6-CORE-2 | Fold còn lại Android | Không màn đen · `#btnAdd` | Không PNG | **FAIL** | — |

## Root cause

- **GAP-QA-E2E-MOB-02** — lúc `yarn e2e-qa-mobile` (1 run) `adb devices` trống · Pixel_2 đã boot trước CLI nhưng rớt offline trước bước Android → early return sau A10-BFF.
- Flow yaml sẵn: `qa/e2e/ios.yaml` · `qa/e2e/android.yaml` (guest → login → `#meChucVu` → `#chucVuPage`) · **chưa** chạy Maestro.
- Bundle override `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` (tránh GAP-QA-E2E-MOB-01) nhưng chưa tới A11.

## Align UX

- **blocked** — thiếu `qa/screens/A3-CORE.png` / `P6-CORE.png` → không Read CORE vs demo (`GAP-MOB-E2E-VIS-01`).
- Prototype: `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` · zones `#chucVuPage` · `#listPane` · `#formPane`.

## Notes

- Sheet RG-02 · GET/POST/PUT `integration/job-titles` · **cấm** DELETE / Kind B / Master / ERP.* / mfeStdUrl / start:std.
- `e2e-no-kill-worker`: không kill node/yarn/worker.
- Queue → **failed** · capture **skipped** · Pending capture khi queue xong (ổn định Pixel_2 adb rồi re-QA) · review code tiếp (autoApprove).
