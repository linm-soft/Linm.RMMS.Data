# QA — Scenarios — cuc-thien-tai

> Status: **FAIL** · e2e runtime `task_007d8bf3` · 2026-11-19T06:01:48.000Z  
> method: `e2e runtime · yarn e2e-qa-mobile` · ios-phase=`phase1_iphone` · **1 run HARD**  
> **Cấm** re-run CLI / Maestro / xcodebuild / assemble trong task (e2e-runtime-mobile.md).

| | |
|--|--|
| Feature | `cuc-thien-tai` |
| Title | [Mobile] Phòng chống thiên tai · `#sc-cuc-thien-tai` |
| Role | `qa` |
| packKind | `hub` |
| changeScope | `new_page` |
| demo account | Auth seed (chưa tới A9) |
| BFF | host `:5202` healthy · A10 **PASS** |
| API | host `:5101` healthy |
| iOS dest | iPhone 17 Pro Max (Booted · UDID `518BFF77-0941-448B-8D37-67678F4506C7`) |
| Android | Pixel_2 · adb **empty** pre-run (no emulator attached) |
| installed bundle | `com.drvn.rmms.store` (sim) |
| CLI launch bundle | `org.linmsoft.rmms` (default · mismatch) |

## Device AC (VN)

| # | Scenario | Expect | Actual | Result |
|---|----------|--------|--------|--------|
| AC-HUB-01 | Auth → hub Phòng chống thiên tai | Title ≥16 · `#sc-cuc-thien-tai` | Không tới launch/capture | **FAIL** |
| AC-HUB-02 | navBack → cuc-dbvn | BackButton live | Không capture | **FAIL** |
| AC-HUB-03 | heroPhoto decorative | bg-storm-hq · ≠ map | Không capture | **FAIL** |
| AC-HUB-04 | 4 PlaceholderRow no `to` | rowDoc/Forecast/Work/Result pending | Không capture | **FAIL** |
| AC-HUB-05 | PlaceholderRow tap | toast LOOKUP placeholder · no nav | Không capture | **FAIL** |
| AC-HUB-06 | Dual iOS≡Android | LAY-STORM · PH-HUB | Không PNG CORE | **FAIL** |
| AC-HUB-07 | Offline sau auth | hub static OK | Không capture | **FAIL** |
| AC-OUT-01 | No invent API/row to/ERP/mfeStdUrl | OUT hold | Không capture (policy) | **FAIL** |

## E2E screenshots

Viewer: `/api/qldb/artifact?id=&rel=qa/scenarios.md` rewrite `screens/{caseId}.png`.

CLI **PASS** = Maestro + PNG không đen + store px. **Không** = khớp design. QA **Read** CORE vs prototype · (`/review-align-ux-ios-android`). Ảnh thiếu → **GAP-MOB-E2E-VIS-01**.

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App/BFF khi mở hub | BFF `:5202` listen | Health OK · step PASS | **PASS** | — |
| A11-LAUNCH | Cán bộ mở app trên iPhone | Màn khách/login đọc được | simctl launch FAIL `org.linmsoft.rmms` code=4 · **GAP-QA-E2E-MOB-01** | **FAIL** | — |
| A9-LOGIN | Cán bộ đăng nhập | Form VN → vào feature | Không chạy (blocked) | **FAIL** | — |
| A3-CORE | Cán bộ vào `#sc-cuc-thien-tai` iPhone | Hub khớp prototype LAY-STORM | Không PNG · **GAP-MOB-E2E-VIS-01** | **FAIL** | — |
| P6-CORE | Cán bộ vào hub Android | Cùng việc trên Pixel 2 | Không chạy (blocked by A11 · adb empty) | **FAIL** | — |
| P6-CORE-2 | Fold còn lại Android | Không màn đen | Không PNG | **FAIL** | — |

## Root cause

- **GAP-QA-E2E-MOB-01** — CLI abort sau A10-BFF (`ok:false`). `simctl launch` target `org.linmsoft.rmms` → FBSOpenApplicationServiceErrorDomain code=4. Sim đã cài **`com.drvn.rmms.store`** (verified `simctl listapps`). Packet cases không kèm `--bundle-id` / `--package-name`.
- Early-stop → A11/A9/A3/P6/P6-2 không capture · **không** PNG CORE dưới `qa/screens/`.
- **GAP-MOB-E2E-VIS-01** — thiếu CORE PNG → **cấm** PASS visual align.
- Docker API `:5101` + Mobile.BFF `:5202` healthy (A10 PASS) · Android adb empty pre-run · **cấm** kill worker (**GAP-QA-E2E-KILL-01** avoided).
- Rollback hint: board **Pending capture** / `qa_fail_rollback` — re-QA với `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store`; **cấm** agent re-run trong task này.

## Align UX

- **blocked** — thiếu `qa/screens/A3-CORE.png` / `P6-CORE.png` → không Read CORE vs demo (`GAP-MOB-E2E-VIS-01`).
- Prototype: `ui/prototype/ios/index.html#sc-cuc-thien-tai` · `ui/prototype/android/index.html#sc-cuc-thien-tai`.
- Zones: DES-MOB-CUC-THIEN-TAI · LAY-STORM · PH-HUB · 4 PlaceholderRow · `data-testid=cuc-thien-tai`.

## Notes

- Hub static · api — · Step 4b N/A · 4 rows no `to` intentional · twin `hoat-dong-thien-tai` pending_confirm · **cấm** mfeStdUrl / start:std / ERP.* / invent row to.
- `e2e-no-kill-worker`: không kill node/yarn/worker.
- Queue → **failed** · board **`qa_fail_rollback`** · store_capture=**skip** · Pending capture khi queue xong.
- CLI 1× (packet flags): `--feature=cuc-thien-tai --cases=A11-LAUNCH,A10-BFF,A9-LOGIN,A3-CORE,P6-CORE,P6-CORE-2` · default bundle `org.linmsoft.rmms`.
