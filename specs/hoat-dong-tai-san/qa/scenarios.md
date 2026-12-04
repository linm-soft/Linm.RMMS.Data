# QA — Scenarios — hoat-dong-tai-san

> Status: **FAIL** · e2e runtime `task_3372905d` · 2026-11-20T08:36:16.000Z  
> method: `e2e runtime · yarn e2e-qa-mobile` · ios-phase=`phase1_iphone` · **1 run HARD**  
> **Cấm** re-run CLI / Maestro / xcodebuild / assemble trong task (e2e-runtime-mobile.md).

| | |
|--|--|
| Feature | `hoat-dong-tai-san` |
| Title | [Mobile] Quản lý tài sản kết cấu hạ tầng — `/hoat-dong/tai-san` |
| Role | `qa` |
| packKind | `hub` |
| demo account | Auth seed (chưa tới A9) |
| BFF | host `:5202` healthy · A10 **PASS** |
| API | host `:5101` healthy |
| iOS dest | iPhone 17 Pro Max (Booted · UDID `518BFF77-0941-448B-8D37-67678F4506C7`) — chưa launch (early-stop) |
| Android | Pixel_2 — **adb empty** tại lúc CLI (emulator OOM / die trước gate) |
| bundleId / package | `com.drvn.rmms.store` (CLI flags) |

## Device AC (VN)

| # | Scenario | Expect | Actual | Result |
|---|----------|--------|--------|--------|
| 1 | Cán bộ mở hub Quản lý tài sản | Title LOOKUP + 6 tiles placeholder + CTA Tra cứu | Không tới launch/capture | **FAIL** |
| 2 | Tap CTA Tra cứu, thống kê tài sản | Nav → `hoat-dong-tai-san-tra-cuu` (wire) | Không capture | **FAIL** |
| 3 | Tap 6 tiles loại TS | Toast «Chưa có màn hình.» · no nav | Không capture | **FAIL** |
| 4 | Dual iOS/Android parity | `#sc-hoat-dong-tai-san` LAY-ASSET / PH-HUB | Không PNG CORE | **FAIL** |

## E2E screenshots

Viewer: `/api/qldb/artifact?id=&rel=qa/scenarios.md` rewrite `screens/{caseId}.png`.

CLI **PASS** = Maestro + PNG không đen + store px. **Không** = khớp design. QA **Read** CORE vs prototype · (`/review-align-ux-ios-android`). Ảnh thiếu → **GAP-MOB-E2E-VIS-01**.

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App/BFF khi mở hub | BFF `:5202` listen | Health OK · step PASS | **PASS** | — |
| A11-LAUNCH | Cán bộ mở app trên iPhone | Màn khách/login đọc được | Không chạy · early-stop **GAP-QA-E2E-MOB-02** | **FAIL** | — |
| A9-LOGIN | Cán bộ đăng nhập | Form VN → vào feature | Không chạy (blocked) | **FAIL** | — |
| A3-CORE | Cán bộ vào `#sc-hoat-dong-tai-san` iPhone | Hub khớp prototype | Không PNG · **GAP-MOB-E2E-VIS-01** | **FAIL** | — |
| P6-CORE | Cán bộ vào hub Android | Cùng việc trên Pixel 2 | `adb devices` trống · **GAP-QA-E2E-MOB-02** | **FAIL** | — |
| P6-CORE-2 | Fold còn lại Android | Không màn đen | Không PNG | **FAIL** | — |

## Root cause

- **GAP-QA-E2E-MOB-02** — `adb devices` trống · Pixel_2 không online (boot attempt OOM / process die · Available Memory < Required) → CLI abort sau A10-BFF (`ok:false` · error `Không có emulator adb`).
- Early-stop → A11/A9/A3/P6/P6-2 không chạy · **không** PNG CORE.
- **GAP-MOB-E2E-VIS-01** — thiếu CORE PNG → **cấm** PASS visual align.
- Docker API `:5101` + Mobile.BFF `:5202` healthy (A10 PASS) · bundle flags `com.drvn.rmms.store` · **cấm** kill worker (**GAP-QA-E2E-KILL-01** avoided).
- Rollback hint: board **Pending capture** / `qa_fail_rollback` — giữ Pixel_2 adb device online (đủ RAM) rồi re-QA; **cấm** agent re-run trong task này.

## Align UX

- **blocked** — thiếu `qa/screens/A3-CORE.png` / `P6-CORE.png` → không Read CORE vs demo (`GAP-MOB-E2E-VIS-01`).
- Prototype: `ui/prototype/ios/index.html#sc-hoat-dong-tai-san` · `ui/prototype/android/index.html#sc-hoat-dong-tai-san`.
- Zones: DES-MOB-HOAT-DONG-TAI-SAN · HUB · CTA · `data-testid=hoat-dong-tai-san`.

## Notes

- Hub · api — · BFF none · Step 4b N/A · 6 tiles placeholder by design · **cấm** mfeStdUrl / start:std / ERP.* · **cấm** invent tile routes.
- `e2e-no-kill-worker`: không kill node/yarn/worker.
- Queue → **failed** · board **`qa_fail_rollback`** · store_capture=**skip** · Pending capture khi queue xong.
- CLI 1×: `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store --ios-phase=phase1_iphone --cases=A11-LAUNCH,A10-BFF,A9-LOGIN,A3-CORE,P6-CORE,P6-CORE-2`.

---
<!-- Version meta: skillId=agent-qa-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.15.2 rulesVersion=2026.11.15.2 versionGate=rechecked -->
