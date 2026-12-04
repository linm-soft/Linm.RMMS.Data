# QA — Scenarios — luu-tru

> Status: **FAIL** · e2e runtime `task_650abeea` · 2026-11-19T12:22:08.000Z  
> method: `e2e runtime · yarn e2e-qa-mobile` · ios-phase=`phase1_iphone` · **1 run HARD**  
> **Cấm** re-run CLI / Maestro / xcodebuild / assemble trong task (e2e-runtime-mobile.md).

| | |
|--|--|
| Feature | `luu-tru` |
| Title | [Mobile] Dữ liệu lưu trữ — `/luu-tru` · alias `/offline` |
| Role | `qa` |
| packKind | `list` |
| demo account | Auth seed (chưa tới A9) |
| BFF | host `:5202` healthy · A10 **PASS** |
| API | host `:5101` healthy |
| iOS dest | iPhone 17 Pro Max (Booted · UDID `518BFF77-0941-448B-8D37-67678F4506C7`) — chưa launch (early-stop) |
| Android | Pixel_2 — **adb device not found** lúc `adb install` (emu drop mid-run) |
| bundleId / package | `com.drvn.rmms.store` (CLI flags) |

## Device AC (VN)

| # | Scenario | Expect | Actual | Result |
|---|----------|--------|--------|--------|
| 1 | Cán bộ mở Dữ liệu lưu trữ | Title + SEG + list/empty | Không tới launch/capture | **FAIL** |
| 2 | Segment Điểm tuần / Sự cố | Lọc local queue | Không capture | **FAIL** |
| 3 | Tap Đồng bộ (#btn-sync) | Replay 2xx-only clear · toast | Không capture | **FAIL** |
| 4 | Dual iOS/Android parity | `#sc-luu-tru` NAV·SEG·BANNER·CARD | Không PNG CORE | **FAIL** |

## E2E screenshots

Viewer: `/api/qldb/artifact?id=&rel=qa/scenarios.md` rewrite `screens/{caseId}.png`.

CLI **PASS** = Maestro + PNG không đen + store px. **Không** = khớp design. QA **Read** CORE vs prototype · (`/review-align-ux-ios-android`). Ảnh thiếu → **GAP-MOB-E2E-VIS-01**.

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App/BFF khi mở OfflineQueue | BFF `:5202` listen | Health OK · step PASS | **PASS** | — |
| A11-LAUNCH | Cán bộ mở app trên iPhone | Màn khách/login đọc được | Không chạy · early-stop **GAP-QA-E2E-MOB-02** | **FAIL** | — |
| A9-LOGIN | Cán bộ đăng nhập | Form VN → vào feature | Không chạy (blocked) | **FAIL** | — |
| A3-CORE | Cán bộ vào `#sc-luu-tru` iPhone | List khớp prototype | Không PNG · **GAP-MOB-E2E-VIS-01** | **FAIL** | — |
| P6-CORE | Cán bộ vào OfflineQueue Android | Cùng việc trên Pixel 2 | `adb install` · device not found · **GAP-QA-E2E-MOB-02** | **FAIL** | — |
| P6-CORE-2 | Fold còn lại Android | Không màn đen | Không PNG | **FAIL** | — |

## Root cause

- **GAP-QA-E2E-MOB-02** — CLI abort sau A10-BFF (`ok:false` · error `adb install FAIL: adb: device 'emulator-5554' not found`). Pixel_2 đã cold-boot trước run; emulator/adb rớt khi CLI install APK.
- Early-stop → A11/A9/A3/P6/P6-2 không chạy · **không** PNG CORE.
- **GAP-MOB-E2E-VIS-01** — thiếu CORE PNG → **cấm** PASS visual align.
- Docker API `:5101` + Mobile.BFF `:5202` healthy (A10 PASS) · bundle `com.drvn.rmms.store` · **cấm** kill worker (**GAP-QA-E2E-KILL-01** avoided).
- Rollback hint: board **Pending capture** / `qa_fail_rollback` — giữ Pixel_2 adb stable rồi re-QA; **cấm** agent re-run trong task này.

## Align UX

- **blocked** — thiếu `qa/screens/A3-CORE.png` / `P6-CORE.png` → không Read CORE vs demo (`GAP-MOB-E2E-VIS-01`).
- Prototype: `ui/prototype/ios/index.html#sc-luu-tru` · `ui/prototype/android/index.html#sc-luu-tru`.
- Zones: DES-MOB-PAT-OFFLINE · `#sc-luu-tru` · NAV · SEG · BANNER · CARD · empty · guestGate · `#btn-sync`.

## Notes

- List · peer patrol-offline reuse · BFF proxy · Step 4b N/A · **cấm** mfeStdUrl / start:std / ERP.* / invent GET queue.
- `e2e-no-kill-worker`: không kill node/yarn/worker.
- Queue → **failed** · board **`qa_fail_rollback`** · store_capture=**skip** · Pending capture khi queue xong.
- CLI 1×: `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store --ios-phase=phase1_iphone --cases=A11-LAUNCH,A10-BFF,A9-LOGIN,A3-CORE,P6-CORE,P6-CORE-2`.
