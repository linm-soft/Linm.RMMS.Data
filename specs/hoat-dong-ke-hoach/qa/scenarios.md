# QA — Scenarios — hoat-dong-ke-hoach

> Status: **FAIL** · e2e runtime `task_0b9a2746` · 2026-11-20T07:02:15.000Z  
> method: `e2e runtime · yarn e2e-qa-mobile` · ios-phase=`phase1_iphone` · **1 run HARD**  
> **Cấm** re-run CLI / Maestro / xcodebuild / assemble trong task (e2e-runtime-mobile.md).

| | |
|--|--|
| Feature | `hoat-dong-ke-hoach` |
| Title | [Mobile] Kế hoạch bảo trì — Hoạt động |
| Role | `qa` |
| packKind | `hub` |
| demo account | Auth seed (chưa tới A9) |
| BFF | host `:5202` healthy · A10 **PASS** |
| API | host `:5101` healthy |
| iOS dest | iPhone 17 Pro Max (Booted) · prep OK · cases blocked early-stop |
| Android | Pixel_2 · adb empty tại lúc CLI `adbSerial()` · **GAP-QA-E2E-MOB-02** |
| bundle | `--bundle-id=com.drvn.rmms.store` · `--package-name=com.drvn.rmms.store` |

## Device AC (VN)

| # | Scenario | Expect | Actual | Result |
|---|----------|--------|--------|--------|
| 1 | Cán bộ mở hub Kế hoạch bảo trì | Title + rowPlanInfo + zone1 open + kids pending | Không tới capture CORE | **FAIL** |
| 2 | Tap Thông tin chung | Toast sibling `hoat-dong-ke-hoach-thong-tin` (pending_confirm) | Không capture | **FAIL** |
| 3 | Dual iOS/Android parity | `#sc-hoat-dong-ke-hoach` LAY-PLAN / PH-HUB | Không PNG CORE | **FAIL** |
| 4 | Kid placeholder no-op | Caption «Chưa có màn hình.» | Không capture | **FAIL** |

## E2E screenshots

Viewer: `/api/qldb/artifact?id=&rel=qa/scenarios.md` rewrite `screens/{caseId}.png`.

CLI **PASS** = Maestro + PNG không đen + store px. **Không** = khớp design. QA **Read** CORE vs prototype · (`/review-align-ux-ios-android`). Ảnh thiếu → **GAP-MOB-E2E-VIS-01**.

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App/BFF khi mở hub | BFF `:5202` listen | Health OK · step PASS | **PASS** | — |
| A11-LAUNCH | Cán bộ mở app trên iPhone | Màn khách/home đọc được | Early-stop trước case loop (adb) | **FAIL** | — |
| A9-LOGIN | Cán bộ đăng nhập | Form VN → vào feature | Không chạy (blocked) | **FAIL** | — |
| A3-CORE | Cán bộ vào `#sc-hoat-dong-ke-hoach` iPhone | Hub khớp prototype | Không PNG · **GAP-MOB-E2E-VIS-01** | **FAIL** | — |
| P6-CORE | Cán bộ vào hub Android | Cùng việc trên Pixel 2 | `adbSerial()` null · **GAP-QA-E2E-MOB-02** | **FAIL** | — |
| P6-CORE-2 | Fold còn lại Android | Không màn đen | Không PNG | **FAIL** | — |

## Root cause

- **GAP-QA-E2E-MOB-02** — CLI `adbSerial()` không thấy emulator `device` tại gate Android (sau A10) · Pixel_2 đã boot trước run nhưng adb mất device giữa chừng / lúc check.
- Early-stop sau A10-BFF · không vào Maestro case loop → không PNG CORE.
- Docker API `:5101` + Mobile.BFF `:5202` healthy (A10 PASS) · **cấm** kill worker (**GAP-QA-E2E-KILL-01**).
- Hub · BFF none trên feature · kids placeholder by design · **cấm** mfeStdUrl / start:std / ERP.*.

## Align UX

- **blocked** — thiếu `qa/screens/A3-CORE.png` / `P6-CORE.png` → không Read CORE vs demo (`GAP-MOB-E2E-VIS-01`).
- Prototype: `ui/prototype/ios/index.html#sc-hoat-dong-ke-hoach` · `ui/prototype/android/index.html#sc-hoat-dong-ke-hoach`.

## Notes

- Twin cite `cuc-ke-hoach` · share PlanHub · parent rowPlan push `/hoat-dong/ke-hoach`.
- Sibling `hoat-dong-ke-hoach-thong-tin` = pending_confirm · cấm auto start.
- `e2e-no-kill-worker`: không kill node/yarn/worker.
- Queue → **failed** · board **`qa_fail_rollback`** · Pending capture khi queue xong (giữ Pixel_2 adb boot_completed=1 + re-QA).
