# QA — Scenarios — toi-gop-y-moi

> Status: **FAIL** · e2e runtime `task_4b96c158` · 2026-11-19T12:57:24.000Z  
> method: `e2e runtime · yarn e2e-qa-mobile` · ios-phase=`phase1_iphone` · **1 run HARD**  
> **Cấm** re-run CLI / Maestro / xcodebuild / assemble trong task (e2e-runtime-mobile.md).

| | |
|--|--|
| Feature | `toi-gop-y-moi` |
| Title | [Mobile] Gửi góp ý mới — `/toi/gop-y/moi` |
| Role | `qa` |
| packKind | `sheet` |
| demo account | Auth seed (chưa tới A9) |
| BFF | host `:5202` healthy · A10 **PASS** |
| API | host `:5101` healthy |
| iOS dest | iPhone 17 Pro Max (Booted · UDID `518BFF77-0941-448B-8D37-67678F4506C7`) — chưa launch (early-stop) |
| Android | Pixel_2 — cold-boot OK trước run · **adb trống** lúc CLI check |
| bundleId / package | `com.drvn.rmms.store` (CLI flags) |

## Device AC (VN)

| # | Scenario | Expect | Actual | Result |
|---|----------|--------|--------|--------|
| 1 | Cán bộ mở sheet Gửi góp ý | TopBar + form FEEDBACK-FORM | Không tới launch/capture | **FAIL** |
| 2 | Validate screen+body required | Inline error · cấm submit | Không capture | **FAIL** |
| 3 | Gửi không ảnh (0–10 optional) | commit→POST→toast→detail | Không capture | **FAIL** |
| 4 | Dual iOS/Android parity | `#feedbackForm` zones | Không PNG CORE | **FAIL** |

## E2E screenshots

Viewer: `/api/qldb/artifact?id=&rel=qa/scenarios.md` rewrite `screens/{caseId}.png`.

CLI **PASS** = Maestro + PNG không đen + store px. **Không** = khớp design. QA **Read** CORE vs prototype · (`/review-align-ux-ios-android`). Ảnh thiếu → **GAP-MOB-E2E-VIS-01**.

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App/BFF khi mở sheet | BFF `:5202` listen | Health OK · step PASS | **PASS** | — |
| A11-LAUNCH | Cán bộ mở app trên iPhone | Màn khách/login đọc được | Không chạy · early-stop **GAP-QA-E2E-MOB-02** | **FAIL** | — |
| A9-LOGIN | Cán bộ đăng nhập | Form VN → vào feature | Không chạy (blocked) | **FAIL** | — |
| A3-CORE | Cán bộ vào `#feedbackForm` iPhone | Form khớp prototype | Không PNG · **GAP-MOB-E2E-VIS-01** | **FAIL** | — |
| P6-CORE | Cán bộ vào form Android | Cùng việc trên Pixel 2 | `adb devices` trống · **GAP-QA-E2E-MOB-02** | **FAIL** | — |
| P6-CORE-2 | Fold còn lại Android | Không màn đen | Không PNG | **FAIL** | — |

## Root cause

- **GAP-QA-E2E-MOB-02** — CLI abort sau A10-BFF (`ok:false` · error `Không có emulator adb`). Pixel_2 đã cold-boot + `boot_completed=1` + `com.drvn.rmms.store` installed trước run; adb mất khi CLI check device.
- Early-stop → A11/A9/A3/P6/P6-2 không chạy · **không** PNG CORE.
- **GAP-MOB-E2E-VIS-01** — thiếu CORE PNG → **cấm** PASS visual align.
- Docker API `:5101` + Mobile.BFF `:5202` healthy (A10 PASS) · bundle flags `com.drvn.rmms.store` · **cấm** kill worker (**GAP-QA-E2E-KILL-01** avoided).
- Rollback hint: board **Pending capture** / `qa_fail_rollback` — giữ Pixel_2 adb stable rồi re-QA; **cấm** agent re-run trong task này.

## Align UX

- **blocked** — thiếu `qa/screens/A3-CORE.png` / `P6-CORE.png` → không Read CORE vs demo (`GAP-MOB-E2E-VIS-01`).
- Prototype: `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` · zones S-TGYM-01 · DES-MOB-FEEDBACK-FORM · `#feedbackForm`.
- Zones: screenName · body · images · pins · btnSend · toastOk/pinFail · leaveModal.

## Notes

- Sheet FEEDBACK-FORM · commit `app-feedback` → POST `integration/feedbacks` · marks soft · **cấm** mfeStdUrl / start:std / ERP.* · peer `feedback` P1 không overwrite.
- store_capture=**skip** (FAIL default) · Worker enqueue review code · re-run capture ở Pending capture.
- CLI JSON: `ok:false` · steps=`[{id:A10-BFF,result:PASS}]` · error=`Không có emulator adb · GAP-QA-E2E-MOB-02`.
