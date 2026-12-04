# QA — Scenarios — cuc-van-hanh

> Status: **FAIL** · e2e runtime `task_bbb5a91e` · 2026-11-19T09:46:35.000Z  
> method: `e2e runtime · yarn e2e-qa-mobile` · ios-phase=`phase1_iphone` · **1 run HARD**  
> **Cấm** re-run CLI / Maestro / xcodebuild / assemble trong task (e2e-runtime-mobile.md).

| | |
|--|--|
| Feature | `cuc-van-hanh` |
| Title | [Mobile] Cục vận hành · `#sc-cuc-van-hanh` |
| Role | `qa` |
| packKind | `hub` |
| changeScope | `new_page` |
| demo account | Auth seed (chưa tới A9) |
| BFF | host `:5202` healthy · A10 **PASS** |
| API | host `:5101` healthy |
| iOS dest | iPhone 17 Pro Max (Booted · UDID `518BFF77-0941-448B-8D37-67678F4506C7`) — chưa launch (early-stop) |
| Android | Pixel_2 cold-boot OK trước run · **adb trống** lúc CLI check (GAP-QA-E2E-MOB-02) |
| installed bundle | `com.drvn.rmms.store` |
| CLI flags | `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store --ios-phase=phase1_iphone` |

## Device AC (VN)

| # | Scenario | Expect | Actual | Result |
|---|----------|--------|--------|--------|
| AC-CVH-01 | Auth → hub Vận hành zone | Title + KPI cards live GET | Không tới launch/capture | **FAIL** |
| AC-CVH-02 | Filter from/to · Apply | Sheet lọc · re-GET dashboard | Không capture | **FAIL** |
| AC-CVH-03 | Cards patrol/inspect/incident + work×4 | Counts + nav/toast sibling | Không capture | **FAIL** |
| AC-CVH-04 | Empty / error / retry | EMPTY · ERROR · btnRetry | Không capture | **FAIL** |
| AC-CVH-05 | Dual iOS≡Android | `#sc-cuc-van-hanh` NAV·FILTER·LEAD·WORK | Không PNG CORE | **FAIL** |
| AC-OUT-01 | No invent API/CRUD/ERP/mfeStdUrl | OUT hold | Không capture (policy) | **FAIL** |

## E2E screenshots

Viewer: `/api/qldb/artifact?id=&rel=qa/scenarios.md` rewrite `screens/{caseId}.png`.

CLI **PASS** = Maestro + PNG không đen + store px. **Không** = khớp design. QA **Read** CORE vs prototype · (`/review-align-ux-ios-android`). Ảnh thiếu → **GAP-MOB-E2E-VIS-01**.

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App/BFF khi mở hub | BFF `:5202` listen | Health OK · step PASS | **PASS** | — |
| A11-LAUNCH | Cán bộ mở app trên iPhone | Màn khách/login đọc được | Không chạy · early-stop **GAP-QA-E2E-MOB-02** | **FAIL** | — |
| A9-LOGIN | Cán bộ đăng nhập | Form VN → vào feature | Không chạy (blocked) | **FAIL** | — |
| A3-CORE | Cán bộ vào `#sc-cuc-van-hanh` iPhone | Hub khớp prototype | Không PNG · **GAP-MOB-E2E-VIS-01** | **FAIL** | — |
| P6-CORE | Cán bộ vào hub Android | Cùng việc trên Pixel 2 | `adb devices` trống · **GAP-QA-E2E-MOB-02** | **FAIL** | — |
| P6-CORE-2 | Fold còn lại Android | Không màn đen | Không PNG | **FAIL** | — |

## Root cause

- **GAP-QA-E2E-MOB-02** — CLI abort sau A10-BFF (`ok:false` · error `Không có emulator adb`). Pixel_2 cold-boot + `boot_completed=1` trước run; adb mất khi CLI check device (~25s).
- Early-stop → A11/A9/A3/P6/P6-2 không chạy · **không** PNG CORE dưới `qa/screens/`.
- **GAP-MOB-E2E-VIS-01** — thiếu CORE PNG → **cấm** PASS visual align.
- Docker API `:5101` + Mobile.BFF `:5202` healthy (A10 PASS) · bundle flags `com.drvn.rmms.store` · **cấm** kill worker (**GAP-QA-E2E-KILL-01** avoided).
- Rollback hint: board **Pending capture** / `qa_fail_rollback` — giữ Pixel_2 adb stable rồi re-QA; **cấm** agent re-run trong task này.

## Align UX

- **blocked** — thiếu `qa/screens/A3-CORE.png` / `P6-CORE.png` → không Read CORE vs demo (`GAP-MOB-E2E-VIS-01`).
- Prototype: `ui/prototype/ios/index.html#sc-cuc-van-hanh` · `ui/prototype/android/index.html#sc-cuc-van-hanh`.
- Zones: DES-MOB-CUC-VAN-HANH · NAV · FILTER · SHEET · LEAD · WORK · EMPTY · ERROR · LOADING · `data-testid=cuc-ops`.

## Notes

- Hub RO · GET `cuc/zones/{code}/dashboard?from&to` · BFF MobileApiProxy · Step 4b N/A · **cấm** mfeStdUrl / start:std / ERP.* · siblings giam-sat / cuc-phien / van-de / cong-viec pending_confirm.
- `e2e-no-kill-worker`: không kill node/yarn/worker.
- Queue → **failed** · board **`qa_fail_rollback`** · store_capture=**skip** · Pending capture khi queue xong.
- CLI 1×: `--feature=cuc-van-hanh --cases=A11-LAUNCH,A10-BFF,A9-LOGIN,A3-CORE,P6-CORE,P6-CORE-2 --bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store --ios-phase=phase1_iphone`.
