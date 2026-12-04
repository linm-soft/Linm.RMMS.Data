# Capture — cuc-nghiem-thu-danh-sach-detail

| Case | Store | Result | Evidence |
|------|-------|--------|----------|
| A10-BFF | A10 · P11 | **PASS** | BFF :5202 healthy |
| A11-LAUNCH | A11 | **FAIL** | not run · GAP-QA-E2E-MOB-02 |
| A9-LOGIN | A9 · P10 | **FAIL** | not run |
| A3-CORE | A3 · A11 | **FAIL** | no PNG · GAP-QA-STORE-01 |
| P6-CORE | P6 · P11 | **FAIL** | no PNG · GAP-QA-STORE-03 · no emulator |
| P6-CORE-2 | P6 | **FAIL** | no PNG · GAP-QA-STORE-03 |

iOS device: iPhone 17 Pro Max (Booted) — Maestro **not started**  
iPad device: DEFER Phase 1  
Android: **no adb emulator** tại CLI start · GAP-QA-E2E-MOB-02  
method: e2e runtime · yarn e2e-qa-mobile · Maestro ON (abort)  
taskId: `task_2eaf1f05` · generatedAt: `2026-11-19T04:52:49.000Z`  
bundleId/package: `com.drvn.rmms.store`

CLI PASS = capture+px only. Visual = `/review-align-ux-ios-android` Read CORE vs demo HTML.  
Align: **blocked** (no CORE PNG) · GAP-MOB-E2E-VIS-01 · GAP-QA-STORE-01 · GAP-QA-STORE-03 · GAP-QA-E2E-MOB-02.

Listing official → `/store-image-capture` confirm file live (cấm AI vẽ).  
Store capture: **skip** (FAIL default) · Pending capture khi queue xong.
