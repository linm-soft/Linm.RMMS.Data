# QA — Scenarios — cuc-dbvn

> Status: **FAIL** · e2e runtime `task_c222f20a` · 2026-11-18T21:18:00.000Z  
> method: `e2e runtime · yarn e2e-qa-mobile` · ios-phase=`phase1_iphone`  
> **Cấm** re-run CLI trong task (e2e-runtime-mobile.md · 1 lần HARD).

| | |
|--|--|
| Feature | `cuc-dbvn` |
| Title | [Mobile] cuc-dbvn — hub `/cuc/dbvn` |
| Role | `qa` |
| packKind | `hub` |
| demo account | Auth seed `linm-soft` / `Linm@2026` (chưa tới A9) |
| BFF | host `:5202` listen · A10 **PASS** |
| API | host `:5101` listen |
| iOS dest | iPhone 17 Pro Max (Booted · reuse · UDID `518BFF77-0941-448B-8D37-67678F4506C7`) |
| Android | Pixel_2 emulator-5554 online (chưa tới capture) |

## Device AC (VN)

| # | Scenario | Expect | Actual | Result |
|---|----------|--------|--------|--------|
| 1 | Cán bộ mở hub Cục ĐBVN offline | Title L1/L2 + hero + 6 HubRow `#sc-cuc-dbvn` | Không launch được app iOS đúng bundle | **FAIL** |
| 2 | Tap 6 sibling rows | Toast pending (siblings pending_confirm) | Không capture | **FAIL** |
| 3 | viewChip role-gate | Chip → Me khi canPickRole | Không capture | **FAIL** |
| 4 | Dual iOS/Android | Parity DES-MOB-CUC-DBVN | Không PNG CORE | **FAIL** |

## E2E screenshots

Viewer: `/api/qldb/artifact?id=&rel=qa/scenarios.md` rewrite `screens/{caseId}.png`.

CLI **PASS** = Maestro + PNG không đen + store px + ảnh không trùng case khác. **Không** = khớp design. QA **Read** CORE vs prototype · title · tính năng · việc cán bộ (`/review-align-ux-ios-android` · `enduser-mismatch.md`). Ảnh đen → **GAP-MOB-E2E-BLANK-01**. Ảnh trùng → **GAP-MOB-E2E-DUP-01**. Bỏ vision → **GAP-MOB-E2E-VIS-01**.

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App/BFF khi mở cuc-dbvn | BFF `:5202` listen | Health · step PASS | **PASS** | — |
| A11-LAUNCH | Cán bộ mở app trên iPhone | Màn khách/home đọc được | `simctl launch` FAIL · CLI mặc định `org.linmsoft.rmms` · sim chỉ có `com.drvn.rmms.store` · FBSOpenApplicationServiceErrorDomain code=4 | **FAIL** | — |
| A9-LOGIN | Cán bộ đăng nhập | Form VN → vào hub | Không chạy (blocked sau launch) | **FAIL** | — |
| A3-CORE | Cán bộ vào `#sc-cuc-dbvn` iPhone | Title + 6 rows khớp prototype | Không PNG · **GAP-MOB-E2E-VIS-01** | **FAIL** | — |
| P6-CORE | Cán bộ vào `#sc-cuc-dbvn` Android | Cùng việc trên Pixel 2 | Không PNG | **FAIL** | — |
| P6-CORE-2 | Fold còn lại Android | Không màn đen | Không PNG | **FAIL** | — |

## Root cause

- **GAP-QA-E2E-MOB-01** — `simctl launch` `org.linmsoft.rmms` (CLI default) trong khi app đã cài = `com.drvn.rmms.store` (`simctl listapps` · path `LinmRmms.app`).
- Rollback hint: Dev/tooling hoặc QA re-run board **Pending capture** với `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` · **cấm** agent tự re-run trong task này.
- API `:5101` + Mobile.Bff `:5202` docker healthy · không kill worker (**GAP-QA-E2E-KILL-01** avoided).

## Align UX

- **blocked** — thiếu `qa/screens/A3-CORE.png` / `P6-CORE.png` → không Read CORE vs demo (`GAP-MOB-E2E-VIS-01`).
- Prototype: `ui/prototype/ios/index.html#sc-cuc-dbvn` · `ui/prototype/android/index.html#sc-cuc-dbvn`.
- Zones: DES-MOB-CUC-DBVN · HERO · ROWS · CHIP.

## Notes

- Hub · BFF none trên slug · form N/A · siblings pending_confirm không test body.
- `e2e-no-kill-worker`: không kill node/yarn/worker.
- Queue → **failed** · board **`qa_fail_rollback`**.
- Store capture: **skip** (default khi FAIL) · re-run capture từ Pending capture khi queue xong.
