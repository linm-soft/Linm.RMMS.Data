# QA — Scenarios — cuc-ke-hoach-thong-tin

> Status: **FAIL** · e2e runtime `task_0cea2711` · 2026-11-18T19:27:29.602Z  
> method: `e2e runtime · yarn e2e-qa-mobile` · ios-phase=`phase1_iphone` · `--skip-start` · `--bundle-id=com.drvn.rmms.store`  
> **Cấm** re-run CLI / Maestro / xcodebuild / assemble trong task (e2e-runtime-mobile.md · 1 lần HARD).

| | |
|--|--|
| Feature | `cuc-ke-hoach-thong-tin` |
| Title | [Mobile] Thông tin chung — kế hoạch Cục |
| Role | `qa` |
| packKind | `list` |
| demo account | Auth seed (chưa tới A9) |
| BFF | host `:5202` listen · A10 **PASS** |
| API | host `:5101` listen |
| iOS dest | iPhone 17 Pro Max (Booted · reuse) |
| Android | Pixel_2 — **adb offline tại lúc CLI** |

## Device AC (VN)

| # | Scenario | Expect | Actual | Result |
|---|----------|--------|--------|--------|
| 1 | Cán bộ mở list Thông tin chung | Title + search + cards pageSize=20 | Không tới launch/capture (no adb) | **FAIL** |
| 2 | Tìm mã / tiêu đề / tuyến | GET search page=1 | Không capture | **FAIL** |
| 3 | Dual iOS/Android parity | `#sc-cuc-ke-hoach-thong-tin` PH-01..05 | Không PNG CORE | **FAIL** |
| 4 | Empty / error / retry | LOOKUP chrome | Không capture | **FAIL** |

## E2E screenshots

Viewer: `/api/qldb/artifact?id=&rel=qa/scenarios.md` rewrite `screens/{caseId}.png`.

CLI **PASS** = Maestro + PNG không đen + store px + ảnh không trùng case khác. **Không** = khớp design. QA **Read** CORE vs prototype · title · tính năng · việc cán bộ (`/review-align-ux-ios-android`). Ảnh đen → **GAP-MOB-E2E-BLANK-01**. Bỏ vision → **GAP-MOB-E2E-VIS-01**.

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App/BFF khi mở list | BFF `:5202` listen | Health 200 · step PASS | **PASS** | — |
| A11-LAUNCH | Cán bộ mở app trên iPhone | Màn khách/home đọc được | Không chạy — CLI dừng sớm | **FAIL** | — |
| A9-LOGIN | Cán bộ đăng nhập | Form VN → vào feature | Không chạy (blocked) | **FAIL** | — |
| A3-CORE | Cán bộ vào `#sc-cuc-ke-hoach-thong-tin` iPhone | Title + search + cards khớp prototype | Không PNG · **GAP-MOB-E2E-VIS-01** | **FAIL** | — |
| P6-CORE | Cán bộ vào list Android | Cùng việc trên Pixel 2 | `Không có emulator adb · GAP-QA-E2E-MOB-02` | **FAIL** | — |
| P6-CORE-2 | Fold còn lại Android | Không màn đen | Không PNG | **FAIL** | — |

## Root cause

- **GAP-QA-E2E-MOB-02** — lúc `yarn e2e-qa-mobile` (1 run) `adb devices` trống · Pixel_2 đã boot trước đó nhưng rớt offline/crash trước CLI · cases Android bắt buộc → early return sau A10-BFF.
- Docker compose rebuild BFF image: NuGet restore fail — dùng host process đã listen (`--skip-start`).
- Bundle override đã truyền `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` (tránh GAP-QA-E2E-MOB-01 cũ) nhưng chưa tới A11.

## Align UX

- **blocked** — thiếu `qa/screens/A3-CORE.png` / `P6-CORE.png` → không Read CORE vs demo (`GAP-MOB-E2E-VIS-01`).
- Prototype: `ui/prototype/ios/index.html#sc-cuc-ke-hoach-thong-tin` · `ui/prototype/android/index.html#sc-cuc-ke-hoach-thong-tin`.

## Notes

- List RO · GET `maintenance/work-orders` · **cấm** Kind B / FAB / export / mfeStdUrl / start:std.
- `e2e-no-kill-worker`: không kill node/yarn/worker.
- Queue → **failed** · board **`qa_fail_rollback`** · Pending capture khi queue xong (ổn định Pixel_2 adb rồi re-QA).
