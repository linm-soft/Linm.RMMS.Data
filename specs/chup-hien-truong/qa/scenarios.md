# QA — Scenarios — chup-hien-truong

> Status: **FAIL** · e2e runtime `task_cb8a0a1a` · 2026-11-20T02:53:14.000Z  
> method: `e2e runtime · yarn e2e-qa-mobile` · ios-phase=`phase1_iphone` · **1 run HARD**  
> **Cấm** re-run CLI / Maestro / xcodebuild / assemble trong task (e2e-runtime-mobile.md).

| | |
|--|--|
| Feature | `chup-hien-truong` |
| Title | [Mobile] Chụp hiện trường / VIS — `/chup-hien-truong` |
| Role | `qa` |
| packKind | `sheet` |
| demo account | Auth seed (chưa tới A9) |
| BFF | host `:5202` healthy · A10 **PASS** |
| API | host `:5101` healthy |
| iOS dest | iPhone 17 Pro Max (Booted · UDID `518BFF77-0941-448B-8D37-67678F4506C7`) — launch FAIL |
| Android | adb empty @ CLI (no emulator attached) |
| bundleId / package | CLI default `org.linmsoft.rmms` — **not installed** on sim |

## Device AC (VN)

| # | Scenario | Expect | Actual | Result |
|---|----------|--------|--------|--------|
| 1 | Cán bộ mở Chụp hiện trường / VIS | `#sc-vis-capture` · PhotoRow + Loc/Acc/Class/Sev | Không tới launch/capture | **FAIL** |
| 2 | GPS Acc≤30 · detect · Gắn sự cố | Primary attach → incident | Không capture | **FAIL** |
| 3 | Bỏ qua / GPS deny / Pattern B | Secondary dismiss · DES-MOB-GPS-DENY | Không capture | **FAIL** |
| 4 | Dual iOS/Android parity | Zones khớp dual proto | Không PNG CORE | **FAIL** |

## E2E screenshots

Viewer: `/api/qldb/artifact?id=&rel=qa/scenarios.md` rewrite `screens/{caseId}.png`.

CLI **PASS** = Maestro + PNG không đen + store px. **Không** = khớp design. QA **Read** CORE vs prototype · (`/review-align-ux-ios-android`). Ảnh thiếu → **GAP-MOB-E2E-VIS-01**.

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App/BFF khi mở sheet | BFF `:5202` listen | Health OK · step PASS | **PASS** | — |
| A11-LAUNCH | Cán bộ mở app trên iPhone | Màn khách/login đọc được | `simctl launch` FAIL · `org.linmsoft.rmms` · **GAP-QA-E2E-MOB-02** | **FAIL** | — |
| A9-LOGIN | Cán bộ đăng nhập | Form VN → vào feature | Không chạy (blocked) | **FAIL** | — |
| A3-CORE | Cán bộ vào `#sc-vis-capture` iPhone | Sheet khớp prototype | Không PNG · **GAP-MOB-E2E-VIS-01** | **FAIL** | — |
| P6-CORE | Cán bộ vào sheet Android | Cùng việc trên emulator | adb empty · **GAP-QA-E2E-MOB-02** | **FAIL** | — |
| P6-CORE-2 | Fold còn lại Android | Không màn đen | Không PNG | **FAIL** | — |

## Root cause

- **GAP-QA-E2E-MOB-02** — CLI abort sau A10-BFF (`ok:false` · `simctl launch FAIL` · FBSOpenApplicationServiceErrorDomain code=4 · bundle `org.linmsoft.rmms` **not installed** on booted iPhone 17 Pro Max). `com.drvn.rmms.store` có trên sim nhưng không phải bundle CLI default.
- Android: `adb devices` trống lúc QA check → P6 blocked cùng GAP.
- Early-stop → A9/A3/P6/P6-2 không capture · **không** PNG CORE.
- **GAP-MOB-E2E-VIS-01** — thiếu CORE PNG → **cấm** PASS visual align.
- Docker API `:5101` + Mobile.BFF `:5202` healthy (A10 PASS) · **cấm** kill worker (**GAP-QA-E2E-KILL-01** avoided).
- Rollback hint: board **Pending capture** / `qa_fail_rollback` — cài đúng bundle trên sim + Pixel emulator adb rồi re-QA; **cấm** agent re-run trong task này.

## Align UX

- **blocked** — thiếu `qa/screens/A3-CORE.png` / `P6-CORE.png` → không Read CORE vs demo (`GAP-MOB-E2E-VIS-01`).
- Prototype: `ui/prototype/ios/index.html#sc-vis-capture` · `ui/prototype/android/index.html#sc-vis-capture`.
- Zones: `sc-vis-capture` · `sectionPhoto` · `photos` · `rowLoc` · `rowAcc` · `rowClass` · `rowSev` · `btnAttach` · `btnSkip` · `validationBanner` · `gpsDeny`.

## Notes

- Sheet · BY-URL `/chup-hien-truong` · peer `vis-capture` keep · Step 4b SKIP · **cấm** mfeStdUrl / start:std / ERP.*.
- `e2e-no-kill-worker`: không kill node/yarn/worker.
- Queue → **failed** · board **`qa_fail_rollback`** · store_capture=**skip** · Pending capture khi queue xong.
- CLI 1×: `--feature=chup-hien-truong --cases=A11-LAUNCH,A10-BFF,A9-LOGIN,A3-CORE,P6-CORE,P6-CORE-2` (packet flags · no 2nd run).
