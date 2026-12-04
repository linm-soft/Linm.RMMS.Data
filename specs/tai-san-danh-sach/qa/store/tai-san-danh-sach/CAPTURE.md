# Capture — tai-san-danh-sach

| Case | Store | Result | Evidence |
|------|-------|--------|----------|
| A10-BFF | A10 · P11 | **PASS** | BFF `:5202` healthy |
| A11-LAUNCH | A11 | **FAIL** | simctl launch · no PNG · GAP-QA-E2E-MOB-01 |
| A9-LOGIN | A9 · P10 | **FAIL** | blocked |
| A3-CORE | A3 · A11 | **FAIL** | no PNG · GAP-MOB-E2E-VIS-01 |
| P6-CORE | P6 · P11 | **FAIL** | early-stop |
| P6-CORE-2 | P6 | **FAIL** | no PNG |

iOS device: sim 6.9" — launch FAIL (`org.linmsoft.rmms`)  
iPad device: DEFER Phase 1  
Android: not reached  
method: e2e runtime · yarn e2e-qa-mobile · Maestro ON · ios-phase=`phase1_iphone`  
bundleId / package: `org.linmsoft.rmms` (default CLI)  
taskId: `task_5a03726f` · generatedAt: `2026-11-19T14:12:33.000Z`  
verdict: **FAIL** · capture: **skip** (CLI FAIL · worker default)

CLI PASS = capture+px only. Visual = `/review-align-ux-ios-android` Read CORE vs demo HTML.  
Align: **blocked** (no CORE PNG) · GAP-MOB-E2E-VIS-01 · GAP-QA-E2E-MOB-01.

PNG dir `qa/screens/` empty after 1× CLI.  
Store capture: **skip** · Pending capture khi queue xong · **cấm** CLI lần 2 trong task này.  
next = `qa_fail_rollback`

---
<!-- Version meta: skillId=agent-qa-mobile skillVersion=2026.11.18.1 schemaVersion=1 rulesVersion=2026.11.15.2 versionGate=rechecked -->
