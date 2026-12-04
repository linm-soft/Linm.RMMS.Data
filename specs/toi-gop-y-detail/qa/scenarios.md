# QA — Scenarios — toi-gop-y-detail

> Status: **FAIL** · e2e runtime `task_cf7402d3` · 2026-11-19T14:55:08.000Z  
> method: `e2e runtime · yarn e2e-qa-mobile` · ios-phase=`phase1_iphone` · **1 run HARD**  
> **Cấm** re-run CLI / Maestro / xcodebuild / assemble trong task (e2e-runtime-mobile.md).

| | |
|--|--|
| Feature | `toi-gop-y-detail` |
| Title | [Mobile] Chi tiết góp ý — `/toi/gop-y/:id` |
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
| 1 | Cán bộ mở sheet Chi tiết góp ý | TopBar + FEEDBACK-DETAIL read | Không tới launch/capture | **FAIL** |
| 2 | Load GET by id · meta/badge/images | Real BFF data · pin RO | Không capture | **FAIL** |
| 3 | Admin confirm/reply / non-admin RO | Gate Soft · POST status | Không capture | **FAIL** |
| 4 | Dual iOS/Android parity | Zones S-TGYD-01 · DES-MOB-TGYD | Không PNG CORE | **FAIL** |

## E2E screenshots

Viewer: `/api/qldb/artifact?id=&rel=qa/scenarios.md` rewrite `screens/{caseId}.png`.

CLI **PASS** = Maestro + PNG không đen + store px. **Không** = khớp design. QA **Read** CORE vs prototype · (`/review-align-ux-ios-android`). Ảnh thiếu → **GAP-MOB-E2E-VIS-01**.

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App/BFF khi mở detail | BFF `:5202` listen | Health OK · step PASS | **PASS** | — |
| A11-LAUNCH | Cán bộ mở app trên iPhone | Màn khách/login đọc được | Không chạy · early-stop **GAP-QA-E2E-MOB-02** | **FAIL** | — |
| A9-LOGIN | Cán bộ đăng nhập | Form VN → vào feature | Không chạy (blocked) | **FAIL** | — |
| A3-CORE | Cán bộ vào FEEDBACK-DETAIL iPhone | Sheet khớp prototype DES-MOB-TGYD | Không PNG · **GAP-MOB-E2E-VIS-01** | **FAIL** | — |
| P6-CORE | Cán bộ vào detail Android | Cùng việc trên Pixel 2 | `adb devices` trống · **GAP-QA-E2E-MOB-02** | **FAIL** | — |
| P6-CORE-2 | Fold còn lại Android | Không màn đen | Không PNG | **FAIL** | — |

## Root cause

- **GAP-QA-E2E-MOB-02** — CLI abort sau A10-BFF (`ok:false` · error `Không có emulator adb`). Pixel_2 đã cold-boot + `boot_completed=1` trước run; adb mất khi CLI check device.
- Early-stop → A11/A9/A3/P6/P6-2 không chạy · **không** PNG CORE.
- **GAP-MOB-E2E-VIS-01** — thiếu CORE PNG → **cấm** PASS visual align · **cấm** Read demo PNG missing.
- Docker API `:5101` + Mobile.BFF `:5202` healthy (A10 PASS) · bundle flags `com.drvn.rmms.store` · **cấm** kill worker (**GAP-QA-E2E-KILL-01** avoided).
- Rollback hint: board **Pending capture** / `qa_fail_rollback` — giữ Pixel_2 adb stable rồi re-QA; **cấm** agent re-run trong task này.

## Align UX

- **blocked** — thiếu `qa/screens/A3-CORE.png` / `P6-CORE.png` → không Read CORE vs demo (`GAP-MOB-E2E-VIS-01`).
- Prototype: `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` · zones S-TGYD-01 · DES-MOB-TGYD · FEEDBACK-DETAIL.
- Zones: pageTitle · screenName · body · images · sender · submittedAt · status · ticket* · timeline · reply* · btnCopy/reject/next · confirmForm/replyForm · toastOk/toastFail.

## Notes

- Sheet FEEDBACK-DETAIL · GET `integration/feedbacks/{id}` · POST `…/{id}/status` · files · marks · **cấm** mfeStdUrl / start:std / ERP.* · peer `feedback` P1 không overwrite.
- store_capture=**skip** (FAIL default) · Worker enqueue review code · re-run capture ở Pending capture.
- CLI JSON: `ok:false` · steps=`[{id:A10-BFF,result:PASS}]` · error=`Không có emulator adb · GAP-QA-E2E-MOB-02`.
- AC-TGYD-01…24 dual · not exercised (capture blocked).

## Verdict

**FAIL** · e2eQa ×1 · capture incomplete · DoR QA **không PASS** · **không** mark queue `completed` → `failed` · next: Pending capture / review code (worker skip capture).
