# Capture — chup-hien-truong

| Case | Store | Result | Evidence |
|------|-------|--------|----------|
| A10-BFF | A10 · P11 | **PASS** | BFF `:5202` healthy |
| A11-LAUNCH | A11 | **FAIL** | simctl launch `org.linmsoft.rmms` · GAP-QA-E2E-MOB-02 |
| A9-LOGIN | A9 · P10 | **FAIL** | blocked |
| A3-CORE | A3 · A11 | **FAIL** | no PNG · GAP-MOB-E2E-VIS-01 |
| P6-CORE | P6 · P11 | **FAIL** | adb empty @ CLI · GAP-QA-E2E-MOB-02 |
| P6-CORE-2 | P6 | **FAIL** | no PNG |

iOS device: iPhone 17 Pro Max (Booted · UDID `518BFF77-0941-448B-8D37-67678F4506C7`) — launch FAIL  
iPad device: DEFER Phase 1  
Android: no emulator attached @ CLI (`adb devices` empty)  
method: e2e runtime · yarn e2e-qa-mobile · Maestro ON · ios-phase=`phase1_iphone`  
bundleId / package: CLI default `org.linmsoft.rmms` (not installed; `com.drvn.rmms.store` present on sim)  
taskId: `task_cb8a0a1a` · generatedAt: `2026-11-20T02:53:14.000Z`

CLI PASS = capture+px only. Visual = `/review-align-ux-ios-android` Read CORE vs demo HTML.  
Align: **blocked** (no CORE PNG) · GAP-MOB-E2E-VIS-01 · GAP-QA-E2E-MOB-02.

Listing official → `/store-image-capture` confirm file live (cấm AI vẽ).  
Store capture: **skip** (FAIL default) · Pending capture khi queue xong.
