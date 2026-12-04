# QA — Scenarios — cuc-tuan

> Status: **FAIL** · e2e runtime `task_df652e5d` · 2026-11-19T03:37:42.000Z  
> method: `e2e runtime · yarn e2e-qa-mobile` · ios-phase=`phase1_iphone` · **1 run HARD**  
> **Cấm** re-run CLI / Maestro / xcodebuild / assemble trong task (e2e-runtime-mobile.md).

| | |
|--|--|
| Feature | `cuc-tuan` |
| Title | [Mobile] Hoạt động Tuần đường và Tuần kiểm — `/cuc/tuan` |
| Role | `qa` |
| packKind | `hub` |
| demo account | Auth seed (chưa tới A9) |
| BFF | host `:5202` healthy · A10 **PASS** |
| API | host `:5101` healthy |
| iOS dest | iPhone 17 Pro Max (Booted · UDID `518BFF77-0941-448B-8D37-67678F4506C7`) — chưa launch (early-stop) |
| Android | Pixel_2 — **adb empty** tại lúc CLI check (emu drop mid-run) |
| bundleId / package | `com.drvn.rmms.store` (CLI flags) |

## Device AC (VN)

| # | Scenario | Expect | Actual | Result |
|---|----------|--------|--------|--------|
| 1 | Cán bộ mở hub Tuần đường / Tuần kiểm | Title LOOKUP + 2 tiles live | Không tới launch/capture | **FAIL** |
| 2 | Tap tileRoad | Nav → `cuc-tuan-tuan-duong` | Không capture | **FAIL** |
| 3 | Tap tileInspect | Nav → `cuc-tuan-tuan-kiem` | Không capture | **FAIL** |
| 4 | Dual iOS/Android parity | `#sc-cuc-tuan` LAY-PAT / PH-HUB | Không PNG CORE | **FAIL** |

## E2E screenshots

Viewer: `/api/qldb/artifact?id=&rel=qa/scenarios.md` rewrite `screens/{caseId}.png`.

CLI **PASS** = Maestro + PNG không đen + store px. **Không** = khớp design. QA **Read** CORE vs prototype · (`/review-align-ux-ios-android`). Ảnh thiếu → **GAP-MOB-E2E-VIS-01**.

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App/BFF khi mở hub | BFF `:5202` listen | Health OK · step PASS | **PASS** | — |
| A11-LAUNCH | Cán bộ mở app trên iPhone | Màn khách/login đọc được | Không chạy · early-stop **GAP-QA-E2E-MOB-02** | **FAIL** | — |
| A9-LOGIN | Cán bộ đăng nhập | Form VN → vào feature | Không chạy (blocked) | **FAIL** | — |
| A3-CORE | Cán bộ vào `#sc-cuc-tuan` iPhone | Hub khớp prototype | Không PNG · **GAP-MOB-E2E-VIS-01** | **FAIL** | — |
| P6-CORE | Cán bộ vào hub Android | Cùng việc trên Pixel 2 | `adb devices` trống · **GAP-QA-E2E-MOB-02** | **FAIL** | — |
| P6-CORE-2 | Fold còn lại Android | Không màn đen | Không PNG | **FAIL** | — |

## Root cause

- **GAP-QA-E2E-MOB-02** — CLI abort sau A10-BFF (`ok:false` · error `Không có emulator adb`). Pixel_2 đã cold-boot + `boot_completed=1` + `com.drvn.rmms.store` installed trước run; adb mất khi CLI check device.
- Early-stop → A11/A9/A3/P6/P6-2 không chạy · **không** PNG CORE.
- **GAP-MOB-E2E-VIS-01** — thiếu CORE PNG → **cấm** PASS visual align.
- Docker API `:5101` + Mobile.BFF `:5202` healthy (A10 PASS) · bundle flags `com.drvn.rmms.store` · **cấm** kill worker (**GAP-QA-E2E-KILL-01** avoided).
- Rollback hint: board **Pending capture** / `qa_fail_rollback` — giữ Pixel_2 adb stable rồi re-QA; **cấm** agent re-run trong task này.

## Align UX

- **blocked** — thiếu `qa/screens/A3-CORE.png` / `P6-CORE.png` → không Read CORE vs demo (`GAP-MOB-E2E-VIS-01`).
- Prototype: `ui/prototype/ios/index.html#sc-cuc-tuan` · `ui/prototype/android/index.html#sc-cuc-tuan`.
- Zones: DES-MOB-CUC-TUAN · LAY-PAT · PH-HUB · TILE-ROAD · TILE-INSPECT · `data-testid=cuc-tuan`.

## Notes

- Hub · api — · BFF none · Step 4b N/A · đúng 2 tiles live · **cấm** mfeStdUrl / start:std / ERP.* · twin `hoat-dong-tuan` pending_confirm.
- `e2e-no-kill-worker`: không kill node/yarn/worker.
- Queue → **failed** · board **`qa_fail_rollback`** · store_capture=**skip** · Pending capture khi queue xong.
- CLI 1×: `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store --ios-phase=phase1_iphone --cases=A11-LAUNCH,A10-BFF,A9-LOGIN,A3-CORE,P6-CORE,P6-CORE-2`.
