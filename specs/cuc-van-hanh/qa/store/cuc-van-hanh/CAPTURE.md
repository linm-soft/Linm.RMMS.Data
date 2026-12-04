# Capture — cuc-van-hanh

| Case | Store | Result | Evidence |
|------|-------|--------|----------|
| A10-BFF | A10 · P11 | **PASS** | — |
| A11-LAUNCH | A11 | **FAIL** | blocked · adb empty trước launch |
| A9-LOGIN | A9 · P10 | **FAIL** | blocked |
| A3-CORE | A3 · A11 | **FAIL** | no PNG |
| P6-CORE | P6 · P11 | **FAIL** | GAP-QA-E2E-MOB-02 · no emulator adb |
| P6-CORE-2 | P6 | **FAIL** | no PNG |

iOS device: iPhone 17 Pro Max (Booted)  
iPad device: DEFER Phase 1  
Android: Pixel_2 cold-boot trước run · adb empty lúc CLI · chưa capture  
method: e2e runtime · yarn e2e-qa-mobile · Maestro ON  
taskId: `task_bbb5a91e` · generatedAt: `2026-11-19T09:46:35.000Z`

CLI PASS = capture+px only. Visual = `/review-align-ux-ios-android` Read CORE vs demo HTML.  
Align: **blocked** (no CORE PNG) · GAP-MOB-E2E-VIS-01 · GAP-QA-E2E-MOB-02.

Listing official → `/store-image-capture` confirm file live (cấm AI vẽ).  
Store capture: **skip** (FAIL default) · Pending capture khi queue xong.
