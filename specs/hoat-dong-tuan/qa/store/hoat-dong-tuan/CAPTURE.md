# Capture — hoat-dong-tuan

| Case | Store | Result | Evidence |
|------|-------|--------|----------|
| A10-BFF | A10 · P11 | **PASS** | BFF `:5202` healthy |
| A11-LAUNCH | A11 | **PASS** | ![A11-LAUNCH](A11-LAUNCH.png) |
| A9-LOGIN | A9 · P10 | **PASS*** | ![A9-LOGIN](A9-LOGIN.png) · harvest px OK · login→home FAIL |
| A3-CORE | A3 · A11 | **FAIL** | no PNG · GAP-QA-STORE-01 · GAP-MOB-E2E-VIS-01 |
| P6-CORE | P6 · P11 | **FAIL** | no PNG · GAP-QA-STORE-03 |
| P6-CORE-2 | P6 | **FAIL** | no PNG · GAP-QA-STORE-03 |

iOS device: iPhone 17 Pro Max (Booted · UDID `518BFF77-0941-448B-8D37-67678F4506C7`)  
iPad device: DEFER Phase 1  
Android: Pixel_2 · emulator-5554 · package `com.drvn.rmms.store`  
method: e2e runtime · yarn e2e-qa-mobile · Maestro ON · ios-phase=`phase1_iphone`  
bundleId / package: `com.drvn.rmms.store`  
taskId: `task_5bb7e025` · generatedAt: `2026-11-20T10:30:05.934Z`

CLI PASS = capture+px only. Visual = `/review-align-ux-ios-android` Read CORE vs demo HTML.  
Align: **blocked** (no CORE PNG) · GAP-MOB-E2E-VIS-01 · GAP-QA-STORE-01 · GAP-QA-STORE-03.

Listing official → `/store-image-capture` confirm file live (cấm AI vẽ).  
Store capture: **skip** (FAIL default) · Pending capture khi queue xong.
