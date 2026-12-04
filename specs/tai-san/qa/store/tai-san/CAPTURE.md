# Capture — tai-san

| Case | Store | Result | Evidence |
|------|-------|--------|----------|
| A10-BFF | A10 · P11 | **PASS** | BFF `:5202` healthy |
| A11-LAUNCH | A11 | **FAIL** | early-stop · no PNG · GAP-QA-E2E-MOB-02 |
| A9-LOGIN | A9 · P10 | **FAIL** | blocked |
| A3-CORE | A3 · A11 | **FAIL** | no PNG · GAP-MOB-E2E-VIS-01 |
| P6-CORE | P6 · P11 | **FAIL** | adb empty @ CLI · GAP-QA-E2E-MOB-02 |
| P6-CORE-2 | P6 | **FAIL** | no PNG |

iOS device: iPhone 17 Pro Max (Booted · UDID `518BFF77-0941-448B-8D37-67678F4506C7`) — chưa launch  
iPad device: DEFER Phase 1  
Android: Pixel_2 — cold-boot + install OK trước run · **adb trống** lúc CLI check  
method: e2e runtime · yarn e2e-qa-mobile · Maestro ON · ios-phase=`phase1_iphone`  
bundleId / package: `com.drvn.rmms.store`  
taskId: `task_160b4df9` · generatedAt: `2026-11-19T13:36:56.000Z`  
verdict: **FAIL** · capture: **skip** (CLI FAIL · worker default)

CLI PASS = capture+px only. Visual = `/review-align-ux-ios-android` Read CORE vs demo HTML.  
Align: **blocked** (no CORE PNG) · GAP-MOB-E2E-VIS-01 · GAP-QA-E2E-MOB-02.

PNG dir `qa/screens/` empty after 1× CLI.  
Store capture: **skip** · Pending capture khi queue xong · **cấm** CLI lần 2 trong task này.  
next = `qa_fail_rollback`
