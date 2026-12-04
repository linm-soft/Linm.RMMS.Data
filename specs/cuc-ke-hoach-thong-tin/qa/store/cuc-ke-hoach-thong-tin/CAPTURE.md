# Capture — cuc-ke-hoach-thong-tin

| Case | Store | Result | Evidence |
|------|-------|--------|----------|
| A10-BFF | A10 · P11 | **PASS** | — |
| A11-LAUNCH | A11 | **FAIL** | blocked · no emulator early-stop |
| A9-LOGIN | A9 · P10 | **FAIL** | blocked |
| A3-CORE | A3 · A11 | **FAIL** | no PNG |
| P6-CORE | P6 · P11 | **FAIL** | no PNG · GAP-QA-E2E-MOB-02 |
| P6-CORE-2 | P6 | **FAIL** | no PNG |

iOS device: iPhone 17 Pro Max (Booted)  
iPad device: DEFER Phase 1  
Android: Pixel_2 — adb empty tại CLI  
method: e2e runtime · yarn e2e-qa-mobile · Maestro ON (chưa chạy flow)  
taskId: `task_0cea2711` · generatedAt: `2026-11-18T19:27:29.602Z`

CLI PASS = capture+px only. Visual = `/review-align-ux-ios-android` Read CORE vs demo HTML.  
Align: **blocked** (no CORE PNG) · GAP-MOB-E2E-VIS-01 · GAP-QA-E2E-MOB-02.

Listing official → `/store-image-capture` confirm file live (cấm AI vẽ).
