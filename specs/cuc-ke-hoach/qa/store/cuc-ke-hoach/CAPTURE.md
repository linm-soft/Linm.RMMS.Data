# Capture — cuc-ke-hoach

| Case | Store | Result | Evidence |
|------|-------|--------|----------|
| A10-BFF | A10 · P11 | **PASS** | — |
| A11-LAUNCH | A11 | **FAIL** | simctl launch `org.linmsoft.rmms` · FBS code=4 · GAP-QA-E2E-MOB-01 |
| A9-LOGIN | A9 · P10 | **FAIL** | blocked |
| A3-CORE | A3 · A11 | **FAIL** | no PNG · GAP-MOB-E2E-VIS-01 |
| P6-CORE | P6 · P11 | **FAIL** | no PNG · GAP-QA-E2E-MOB-02 |
| P6-CORE-2 | P6 | **FAIL** | no PNG |

iOS device: iPhone 17 Pro Max (Booted)  
iPad device: DEFER Phase 1  
Android: Pixel_2 — adb empty tại CLI  
method: e2e runtime · yarn e2e-qa-mobile · Maestro ON (chưa chạy flow)  
taskId: `task_b8a9b38a` · generatedAt: `2026-11-18T23:23:30.000Z`

CLI PASS = capture+px only. Visual = `/review-align-ux-ios-android` Read CORE vs demo HTML.  
Align: **blocked** (no CORE PNG) · GAP-QA-E2E-MOB-01 · GAP-QA-E2E-MOB-02 · GAP-MOB-E2E-VIS-01.

Listing official → `/store-image-capture` confirm file live (cấm AI vẽ).
