# Capture — cuc-tuan-tuan-kiem-detail

| Case | Store | Result | Evidence |
|------|-------|--------|----------|
| A10-BFF | A10 · P11 | **PASS** | BFF `:5202` healthy |
| A11-LAUNCH | A11 | **FAIL** | no PNG · simctl launch FAIL `org.linmsoft.rmms` |
| A9-LOGIN | A9 · P10 | **FAIL** | not reached |
| A3-CORE | A3 · A11 | **FAIL** | no PNG · GAP-QA-LAUNCH-01 · GAP-MOB-E2E-VIS-01 |
| P6-CORE | P6 · P11 | **FAIL** | no PNG · GAP-QA-STORE-03 |
| P6-CORE-2 | P6 | **FAIL** | no PNG |

iOS device: simctl launch die · default bundle `org.linmsoft.rmms`  
iPad device: DEFER Phase 1  
Android: not reached (CLI stop sau A10)  
method: e2e runtime · yarn e2e-qa-mobile · Maestro ON · **1× HARD**  
taskId: `task_0244e1a9` · generatedAt: `2026-11-19T03:04:12.000Z`

CLI PASS = capture+px only. Visual = `/review-align-ux-ios-android` Read CORE vs demo HTML.  
Align: **blocked** (no CORE PNG) · GAP-QA-LAUNCH-01 · GAP-QA-STORE-03 · GAP-MOB-E2E-VIS-01.

Root: `simctl launch FAIL` · FBSOpenApplicationServiceErrorDomain code=4 · Simulator failed to open `org.linmsoft.rmms`.

Capture **skipped** after CLI FAIL (1 lần HARD). Re-run chỉ Pending capture.

Listing official → `/store-image-capture` confirm file live (cấm AI vẽ).
