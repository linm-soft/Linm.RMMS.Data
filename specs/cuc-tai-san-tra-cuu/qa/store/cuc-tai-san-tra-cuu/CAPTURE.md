# Capture — cuc-tai-san-tra-cuu

| Case | Store | Result | Evidence |
|------|-------|--------|----------|
| A10-BFF | A10 · P11 | **PASS** | — |
| A11-LAUNCH | A11 | **PASS** | A11-LAUNCH.png · 1320×2868 |
| A9-LOGIN | A9 · P10 | **PASS** (form PNG) | A9-LOGIN.png · 1320×2868 · Maestro vẫn FAIL `sc-home` |
| A3-CORE | A3 · A11 | **FAIL** | no PNG · GAP-QA-STORE-01 |
| P6-CORE | P6 · P11 | **FAIL** | no PNG · GAP-QA-STORE-03 |
| P6-CORE-2 | P6 | **FAIL** | no PNG · GAP-QA-STORE-03 |

iOS device: iPhone 17 Pro Max (Booted)  
iPad device: DEFER Phase 1  
Android: Pixel_2 (emulator-5554) — Maestro AND FAIL tại login assert  
method: e2e runtime · yarn e2e-qa-mobile · Maestro ON  
taskId: `task_4840d292` · generatedAt: `2026-11-18T21:59:10.000Z`  
bundleId/package: `com.drvn.rmms.store`

CLI PASS = capture+px only. Visual = `/review-align-ux-ios-android` Read CORE vs demo HTML.  
Align: **blocked** (no CORE PNG) · GAP-MOB-E2E-VIS-01 · GAP-QA-STORE-01 · GAP-QA-STORE-03.

Listing official → `/store-image-capture` confirm file live (cấm AI vẽ).  
Store capture: **skip** (FAIL default) · Pending capture khi queue xong.
