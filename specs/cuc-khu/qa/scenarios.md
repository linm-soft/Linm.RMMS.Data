# QA — Scenarios — cuc-khu

> Status: **FAIL** · e2e runtime `task_fa9a7019` · 2026-11-19T11:45:05.491Z  
> method: `e2e runtime · yarn e2e-qa-mobile` · **1 run HARD**  
> **Cấm** re-run CLI / Maestro / xcodebuild / assemble trong task (e2e-runtime-mobile.md).

| | |
|--|--|
| Feature | `cuc-khu` |
| Title | [Mobile] Cuc Khu — `/cuc/:khuKey` |
| Role | `qa` |
| packKind | `hub` |
| demo account | Auth seed (chưa tới A9) |
| BFF | host `:5202` healthy · A10 **PASS** |
| API | host `:5101` healthy |
| iOS dest | iPhone 17 Pro Max (Booted · UDID `518BFF77-0941-448B-8D37-67678F4506C7`) — simctl launch FAIL |
| Android | **adb trống** · không emulator |
| bundleId / package | CLI default `org.linmsoft.rmms` (launch FAIL) |

## Device AC (VN)

| # | Scenario | Expect | Actual | Result |
|---|----------|--------|--------|--------|
| 1 | Cán bộ mở hub Cuc Khu | Title + Segment Dashboard/Khu QL + work/area live | Không tới launch/capture | **FAIL** |
| 2 | Empty / error / retry | emptyInfra · routeEmpty · err · retry | Không capture | **FAIL** |
| 3 | Dual iOS/Android parity | `#sc-cuc-khu` NAV·SEG·WORK·AREA | Không PNG CORE | **FAIL** |

## E2E screenshots

Viewer: `/api/qldb/artifact?id=&rel=qa/scenarios.md` rewrite `screens/{caseId}.png`.

CLI **PASS** = Maestro + PNG không đen + store px. **Không** = khớp design. QA **Read** CORE vs prototype · (`/review-align-ux-ios-android`). Ảnh thiếu → **GAP-MOB-E2E-VIS-01**.

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App/BFF khi mở hub | BFF `:5202` listen | Health OK · step PASS | **PASS** | — |
| A11-LAUNCH | Cán bộ mở app trên iPhone | Màn khách/login đọc được | `simctl launch` FAIL `org.linmsoft.rmms` · **GAP-QA-E2E-MOB-02** | **FAIL** | — |
| A9-LOGIN | Cán bộ đăng nhập | Form VN → vào feature | Không chạy (blocked) | **FAIL** | — |
| A3-CORE | Cán bộ vào `#sc-cuc-khu` iPhone | Hub khớp prototype | Không PNG · **GAP-MOB-E2E-VIS-01** | **FAIL** | — |
| P6-CORE | Cán bộ vào hub Android | Cùng việc trên emulator | `adb devices` trống · **GAP-QA-E2E-MOB-02** | **FAIL** | — |
| P6-CORE-2 | Fold còn lại Android | Không màn đen | Không PNG | **FAIL** | — |

## Root cause

- **GAP-QA-E2E-MOB-02** — CLI abort sau A10-BFF: `simctl launch FAIL` domain=`FBSOpenApplicationServiceErrorDomain` code=4 · bundle `org.linmsoft.rmms` không launch trên iPhone 17 Pro Max. Android: `adb devices` trống.
- Early-stop → A11/A9/A3/P6/P6-2 không capture · **không** PNG CORE.
- **GAP-MOB-E2E-VIS-01** — thiếu CORE PNG → **cấm** PASS visual align.
- Docker API `:5101` + Mobile.BFF `:5202` healthy (A10 PASS) · **cấm** kill worker (**GAP-QA-E2E-KILL-01** avoided).
- Hint Pending capture: dùng bundle store `com.drvn.rmms.store` (peer features) + giữ Pixel_2 adb stable · **cấm** agent re-run trong task này.

## Align UX

- **blocked** — thiếu `qa/screens/A3-CORE.png` / `P6-CORE.png` → không Read CORE vs demo (`GAP-MOB-E2E-VIS-01`).
- Prototype: `ui/prototype/ios/index.html#sc-cuc-khu` · `ui/prototype/android/index.html#sc-cuc-khu`.
- Zones: DES-MOB-CUC-KHU · NAV · SEG · WORK · AREA · EMPTY · ERROR · LOADING · `data-testid=cuc-khu`.

## Notes

- Hub RO 2-face · GET `cuc/zones/{code}` + `…/infrastructure` · BFF MobileApiProxy · Step 4b N/A · **cấm** mfeStdUrl / start:std / ERP.* · siblings cuc-ha-tang/cuc-van-hanh pending_confirm.
- `e2e-no-kill-worker`: không kill node/yarn/worker.
- Queue → **failed** · board **`qa_fail_rollback`** · store_capture=**skip** · Pending capture khi queue xong.
- CLI 1×: `--feature=cuc-khu --cases=A11-LAUNCH,A10-BFF,A9-LOGIN,A3-CORE,P6-CORE,P6-CORE-2` · exit 1 @ 2026-11-19T11:45:05.491Z.
