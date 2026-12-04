# Capture — hoat-dong-ke-hoach

| Case | Store | Result | Evidence |
|------|-------|--------|----------|
| A10-BFF | A10 · P11 | **PASS** | BFF `:5202` healthy |
| A11-LAUNCH | A11 | **FAIL** | early-stop · GAP-QA-E2E-MOB-02 (adb) |
| A9-LOGIN | A9 · P10 | **FAIL** | blocked |
| A3-CORE | A3 · A11 | **FAIL** | no PNG · GAP-MOB-E2E-VIS-01 |
| P6-CORE | P6 · P11 | **FAIL** | no PNG · GAP-QA-E2E-MOB-02 |
| P6-CORE-2 | P6 | **FAIL** | no PNG |

iOS device: iPhone 17 Pro Max (Booted) · bundle `com.drvn.rmms.store`  
iPad device: DEFER Phase 1  
Android: Pixel_2 — `adbSerial()` empty tại CLI gate  
method: e2e runtime · yarn e2e-qa-mobile · Maestro ON (chưa chạy flow)  
taskId: `task_0b9a2746` · generatedAt: `2026-11-20T07:02:15.000Z`

CLI PASS = capture+px only. Visual = `/review-align-ux-ios-android` Read CORE vs demo HTML.  
Align: **blocked** (no CORE PNG) · GAP-QA-E2E-MOB-02 · GAP-MOB-E2E-VIS-01.

Listing official → `/store-image-capture` confirm file live (cấm AI vẽ).
