# QA — Scenarios — cuc-nghiem-thu

> Status: **FAIL** · e2e runtime `task_b8937bea` · 2026-11-19T05:31:29.000Z  
> method: `e2e runtime · yarn e2e-qa-mobile` · ios-phase=`phase1_iphone` · **1 run HARD**  
> **Cấm** re-run CLI / Maestro / xcodebuild / assemble trong task (e2e-runtime-mobile.md).

| | |
|--|--|
| Feature | `cuc-nghiem-thu` |
| Title | [Mobile] Nghiệm thu, thanh toán · `#sc-cuc-nghiem-thu` |
| Role | `qa` |
| packKind | `hub` |
| changeScope | `new_page` |
| demo account | Auth seed (chưa tới A9) |
| BFF | host `:5202` healthy · A10 **PASS** |
| API | host `:5101` healthy |
| iOS dest | iPhone 17 Pro Max (Booted · UDID `518BFF77-0941-448B-8D37-67678F4506C7`) |
| Android | Pixel_2 · emulator-5554 `device` · `boot_completed=1` (pre-run) |
| installed bundle | `com.drvn.rmms.store` (sim) |
| CLI launch bundle | `org.linmsoft.rmms` (default · mismatch) |

## Device AC (VN)

| # | Scenario | Expect | Actual | Result |
|---|----------|--------|--------|--------|
| AC-HUB-01 | Auth → hub Nghiệm thu, thanh toán | Title ≥16 · `#sc-cuc-nghiem-thu` | Không tới launch/capture | **FAIL** |
| AC-HUB-02 | tileAccept live | → `cuc-nghiem-thu-danh-sach` | Không capture | **FAIL** |
| AC-HUB-03 | tileAcceptSub LOOKUP | acceptListSub visible | Không capture | **FAIL** |
| AC-HUB-04 | tilePay placeholder | no to · data-placeholder=1 | Không capture | **FAIL** |
| AC-HUB-05 | tilePay tap | toast LOOKUP placeholder · no nav | Không capture | **FAIL** |
| AC-HUB-06 | navBack | → cuc-dbvn | Không capture | **FAIL** |
| AC-HUB-07 | Dual iOS≡Android | LAY-NT · PH-HUB | Không PNG CORE | **FAIL** |
| AC-HUB-08 | Offline sau auth | hub static OK | Không capture | **FAIL** |
| AC-OUT-01 | No invent API/to pay/ERP/mfeStdUrl | OUT hold | Không capture (policy) | **FAIL** |

## E2E screenshots

Viewer: `/api/qldb/artifact?id=&rel=qa/scenarios.md` rewrite `screens/{caseId}.png`.

CLI **PASS** = Maestro + PNG không đen + store px. **Không** = khớp design. QA **Read** CORE vs prototype · (`/review-align-ux-ios-android`). Ảnh thiếu → **GAP-MOB-E2E-VIS-01**.

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App/BFF khi mở hub | BFF `:5202` listen | Health OK · step PASS | **PASS** | — |
| A11-LAUNCH | Cán bộ mở app trên iPhone | Màn khách/login đọc được | simctl launch FAIL `org.linmsoft.rmms` code=4 · **GAP-QA-E2E-MOB-01** | **FAIL** | — |
| A9-LOGIN | Cán bộ đăng nhập | Form VN → vào feature | Không chạy (blocked) | **FAIL** | — |
| A3-CORE | Cán bộ vào `#sc-cuc-nghiem-thu` iPhone | Hub khớp prototype LAY-NT | Không PNG · **GAP-MOB-E2E-VIS-01** | **FAIL** | — |
| P6-CORE | Cán bộ vào hub Android | Cùng việc trên Pixel 2 | Không chạy (blocked by A11) | **FAIL** | — |
| P6-CORE-2 | Fold còn lại Android | Không màn đen | Không PNG | **FAIL** | — |

## Root cause

- **GAP-QA-E2E-MOB-01** — CLI abort sau A10-BFF (`ok:false`). `simctl launch` target `org.linmsoft.rmms` → FBSOpenApplicationServiceErrorDomain code=4. Sim đã cài **`com.drvn.rmms.store`** (verified `simctl listapps`). Packet cases không kèm `--bundle-id` / `--package-name`.
- Early-stop → A11/A9/A3/P6/P6-2 không capture · **không** PNG CORE dưới `qa/screens/`.
- **GAP-MOB-E2E-VIS-01** — thiếu CORE PNG → **cấm** PASS visual align.
- Docker API `:5101` + Mobile.BFF `:5202` healthy (A10 PASS) · Pixel_2 adb OK pre-run · **cấm** kill worker (**GAP-QA-E2E-KILL-01** avoided).
- Rollback hint: board **Pending capture** / `qa_fail_rollback` — re-QA với `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store`; **cấm** agent re-run trong task này.

## Align UX

- **blocked** — thiếu `qa/screens/A3-CORE.png` / `P6-CORE.png` → không Read CORE vs demo (`GAP-MOB-E2E-VIS-01`).
- Prototype: `ui/prototype/ios/index.html#sc-cuc-nghiem-thu` · `ui/prototype/android/index.html#sc-cuc-nghiem-thu`.
- Zones: DES-MOB-CUC-NGHIEM-THU · LAY-NT · PH-HUB · tileAccept · tilePay placeholder · `data-testid=cuc-nghiem-thu`.

## Notes

- Hub static · api — · Step 4b N/A · tilePay placeholder intentional · twin `hoat-dong-nghiem-thu` pending_confirm · **cấm** mfeStdUrl / start:std / ERP.* / invent to pay.
- `e2e-no-kill-worker`: không kill node/yarn/worker.
- Queue → **failed** · board **`qa_fail_rollback`** · store_capture=**skip** · Pending capture khi queue xong.
- CLI 1× (packet flags): `--feature=cuc-nghiem-thu --cases=A11-LAUNCH,A10-BFF,A9-LOGIN,A3-CORE,P6-CORE,P6-CORE-2` · default bundle `org.linmsoft.rmms`.
