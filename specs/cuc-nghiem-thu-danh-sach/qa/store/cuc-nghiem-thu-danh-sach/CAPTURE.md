# Capture — cuc-nghiem-thu-danh-sach

| Field | Value |
|-------|-------|
| feature | `cuc-nghiem-thu-danh-sach` |
| method | `e2e runtime · yarn e2e-qa-mobile` |
| iosDevice | **iPhone 17 Pro Max** (6.9" · phase1 · Booted) |
| android | Pixel_2 · **1080×1920** · adb OK pre-run (blocked by A11) |
| iPad | **DEFER** Phase 1 |
| capturedAt | `2026-11-19T04:25:52.000Z` |
| CLI | `ok: false` · A10 PASS · A11 launch FAIL |
| taskId | `task_23a2360f` |

| Case | Store | Result | Evidence |
|------|-------|--------|----------|
| A10-BFF | A10 · P11 | **PASS** | BFF `:5202` healthy |
| A11-LAUNCH | A11 | **FAIL** | simctl `org.linmsoft.rmms` code=4 · GAP-QA-E2E-MOB-01 · no PNG |
| A9-LOGIN | A9 · P10 | **FAIL** | blocked |
| A3-CORE | A3 · A11 | **FAIL** | no PNG · GAP-MOB-E2E-VIS-01 |
| P6-CORE | P6 · P11 | **FAIL** | blocked · no PNG |
| P6-CORE-2 | P6 | **FAIL** | no PNG |

bundle installed: `com.drvn.rmms.store` · CLI default launch: `org.linmsoft.rmms`  
Align: **blocked** (no CORE PNG) · GAP-QA-E2E-MOB-01 · GAP-MOB-E2E-VIS-01.

CLI PASS = capture+px only. Visual = `/review-align-ux-ios-android` Read CORE vs demo HTML.  
Listing official → `/store-image-capture` confirm file live (**cấm** AI vẽ).  
Store capture: **skip** (FAIL default) · Pending capture khi queue xong.
