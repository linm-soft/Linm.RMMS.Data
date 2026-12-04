# QA — Scenarios — cuc-atgt

> Status: **FAIL** · e2e runtime `task_9415a466` · 2026-11-19T07:12:00.000Z  
> method: `e2e runtime · yarn e2e-qa-mobile` · **1 run HARD**  
> **Cấm** re-run CLI / Maestro / xcodebuild / assemble trong task (e2e-runtime-mobile.md).

| | |
|--|--|
| Feature | `cuc-atgt` |
| Title | [Mobile] An toàn giao thông · `#sc-cuc-atgt` |
| Role | `qa` |
| packKind | `hub` |
| changeScope | `new_page` |
| demo account | Auth seed (chưa tới A9) |
| BFF | host `:5202` healthy · A10 **PASS** |
| API | host `:5101` healthy |
| iOS dest | iPhone 17 Pro Max (Booted · UDID `518BFF77-0941-448B-8D37-67678F4506C7`) |
| Android | adb **empty** · **GAP-QA-E2E-MOB-02** |
| installed bundle | `com.drvn.rmms.store` |
| CLI flags | `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` |

## Device AC (VN)

| # | Scenario | Expect | Actual | Result |
|---|----------|--------|--------|--------|
| AC-HUB-01 | Auth → hub An toàn giao thông | Title ≥16 · `#sc-cuc-atgt` | Không tới launch/capture | **FAIL** |
| AC-HUB-02 | navBack → cuc-dbvn | BackButton live | Không capture | **FAIL** |
| AC-HUB-03 | heroPhoto decorative | bg-safety-hq · ≠ map | Không capture | **FAIL** |
| AC-HUB-04 | 2 PlaceholderRow no `to` | rowReport/rowResult pending | Không capture | **FAIL** |
| AC-HUB-05 | PlaceholderRow tap | toast LOOKUP placeholder · no nav | Không capture | **FAIL** |
| AC-HUB-06 | Dual iOS≡Android | LAY-ATGT · PH-HUB | Không PNG CORE | **FAIL** |
| AC-HUB-07 | Offline sau auth | hub static OK | Không capture | **FAIL** |
| AC-OUT-01 | No invent API/row to/ERP/mfeStdUrl | OUT hold | Không capture (policy) | **FAIL** |

## E2E screenshots

Viewer: `/api/qldb/artifact?id=&rel=qa/scenarios.md` rewrite `screens/{caseId}.png`.

CLI **PASS** = Maestro + PNG không đen + store px. **Không** = khớp design. QA **Read** CORE vs prototype · (`/review-align-ux-ios-android`). Ảnh thiếu → **GAP-MOB-E2E-VIS-01**.

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App/BFF khi mở hub | BFF `:5202` listen | Health OK · step PASS | **PASS** | — |
| A11-LAUNCH | Cán bộ mở app trên iPhone | Màn khách/login đọc được | Không chạy (CLI abort adb empty trước launch) | **FAIL** | — |
| A9-LOGIN | Cán bộ đăng nhập | Form VN → vào feature | Không chạy (blocked) | **FAIL** | — |
| A3-CORE | Cán bộ vào `#sc-cuc-atgt` iPhone | Hub khớp prototype LAY-ATGT | Không PNG · **GAP-MOB-E2E-VIS-01** | **FAIL** | — |
| P6-CORE | Cán bộ vào hub Android | Cùng việc trên emulator | **GAP-QA-E2E-MOB-02** · adb empty | **FAIL** | — |
| P6-CORE-2 | Fold còn lại Android | Không màn đen | Không PNG | **FAIL** | — |

## Root cause

- **GAP-QA-E2E-MOB-02** — CLI abort sau A10-BFF (`ok:false`): `Không có emulator adb`. `adb devices` empty · iOS sim Booted nhưng pipeline yêu cầu dual iOS+Android trước launch/Maestro.
- Early-stop → A11/A9/A3/P6/P6-2 không capture · **không** PNG CORE dưới `qa/screens/`.
- **GAP-MOB-E2E-VIS-01** — thiếu CORE PNG → **cấm** PASS visual align.
- Docker API `:5101` + Mobile.BFF `:5202` healthy (A10 PASS) · **cấm** kill worker (**GAP-QA-E2E-KILL-01** avoided).
- Bundle flags đã truyền `com.drvn.rmms.store` (tránh GAP-QA-E2E-MOB-01 đã biết) — abort trước bước launch.
- Rollback hint: board **Pending capture** / `qa_fail_rollback` — boot Android emulator rồi re-QA; **cấm** agent re-run trong task này.

## Align UX

- **blocked** — thiếu `qa/screens/A3-CORE.png` / `P6-CORE.png` → không Read CORE vs demo (`GAP-MOB-E2E-VIS-01`).
- Prototype: `ui/prototype/ios/index.html#sc-cuc-atgt` · `ui/prototype/android/index.html#sc-cuc-atgt`.
- Zones: DES-MOB-CUC-ATGT · LAY-ATGT · PH-HUB · 2 PlaceholderRow · `data-testid=cuc-atgt`.

## Notes

- Hub static · api — · Step 4b N/A · 2 rows no `to` intentional · twin `hoat-dong-atgt` pending_confirm · **cấm** mfeStdUrl / start:std / ERP.* / invent row to.
- `e2e-no-kill-worker`: không kill node/yarn/worker.
- Queue → **failed** · board **`qa_fail_rollback`** · store_capture=**skip** · Pending capture khi queue xong.
- CLI 1×: `--feature=cuc-atgt --cases=A11-LAUNCH,A10-BFF,A9-LOGIN,A3-CORE,P6-CORE,P6-CORE-2 --bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store`.
