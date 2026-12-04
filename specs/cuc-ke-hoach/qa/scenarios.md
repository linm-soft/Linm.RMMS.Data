# QA — Scenarios — cuc-ke-hoach

> Status: **FAIL** · e2e runtime `task_b8a9b38a` · 2026-11-18T23:23:30.000Z  
> method: `e2e runtime · yarn e2e-qa-mobile` · ios-phase=`phase1_iphone` · **1 run HARD**  
> **Cấm** re-run CLI / Maestro / xcodebuild / assemble trong task (e2e-runtime-mobile.md).

| | |
|--|--|
| Feature | `cuc-ke-hoach` |
| Title | [Mobile] Kế hoạch bảo trì — Cục |
| Role | `qa` |
| packKind | `hub` |
| demo account | Auth seed (chưa tới A9) |
| BFF | host `:5202` healthy · A10 **PASS** |
| API | host `:5101` healthy |
| iOS dest | iPhone 17 Pro Max (Booted) · launch FAIL |
| Android | Pixel_2 — **adb empty** tại lúc CLI |

## Device AC (VN)

| # | Scenario | Expect | Actual | Result |
|---|----------|--------|--------|--------|
| 1 | Cán bộ mở hub Kế hoạch bảo trì | Title + rowPlanInfo + zone1 open + kids pending | Không tới launch/capture | **FAIL** |
| 2 | Tap Thông tin chung | Nav → `cuc-ke-hoach-thong-tin` | Không capture | **FAIL** |
| 3 | Dual iOS/Android parity | `#sc-cuc-ke-hoach` LAY-PLAN / PH-HUB | Không PNG CORE | **FAIL** |
| 4 | Kid placeholder no-op | Caption «Chưa có màn hình.» | Không capture | **FAIL** |

## E2E screenshots

Viewer: `/api/qldb/artifact?id=&rel=qa/scenarios.md` rewrite `screens/{caseId}.png`.

CLI **PASS** = Maestro + PNG không đen + store px. **Không** = khớp design. QA **Read** CORE vs prototype · (`/review-align-ux-ios-android`). Ảnh thiếu → **GAP-MOB-E2E-VIS-01**.

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App/BFF khi mở hub | BFF `:5202` listen | Health OK · step PASS | **PASS** | — |
| A11-LAUNCH | Cán bộ mở app trên iPhone | Màn khách/home đọc được | `simctl launch FAIL` · `org.linmsoft.rmms` · FBSOpenApplication code=4 | **FAIL** | — |
| A9-LOGIN | Cán bộ đăng nhập | Form VN → vào feature | Không chạy (blocked) | **FAIL** | — |
| A3-CORE | Cán bộ vào `#sc-cuc-ke-hoach` iPhone | Hub khớp prototype | Không PNG · **GAP-MOB-E2E-VIS-01** | **FAIL** | — |
| P6-CORE | Cán bộ vào hub Android | Cùng việc trên Pixel 2 | `adb devices` trống · **GAP-QA-E2E-MOB-02** | **FAIL** | — |
| P6-CORE-2 | Fold còn lại Android | Không màn đen | Không PNG | **FAIL** | — |

## Root cause

- **GAP-QA-E2E-MOB-01** — CLI launch default bundle `org.linmsoft.rmms` fail (FBSOpenApplicationServiceErrorDomain code=4) trên iPhone 17 Pro Max Booted · sibling hub dùng `com.drvn.rmms.store`.
- **GAP-QA-E2E-MOB-02** — `adb devices` trống · không emulator → Android cases không chạy.
- Early-stop sau A10-BFF · A11 fail → không PNG CORE.
- Docker API `:5101` + Mobile.BFF `:5202` healthy (A10 PASS) · **cấm** kill worker.

## Align UX

- **blocked** — thiếu `qa/screens/A3-CORE.png` / `P6-CORE.png` → không Read CORE vs demo (`GAP-MOB-E2E-VIS-01`).
- Prototype: `ui/prototype/ios/index.html#sc-cuc-ke-hoach` · `ui/prototype/android/index.html#sc-cuc-ke-hoach`.

## Notes

- Hub · no API · BFF none · kids placeholder by design · **cấm** mfeStdUrl / start:std / ERP.*.
- `e2e-no-kill-worker`: không kill node/yarn/worker.
- Queue → **failed** · board **`qa_fail_rollback`** · Pending capture khi queue xong (store bundle + Pixel_2 adb rồi re-QA).
