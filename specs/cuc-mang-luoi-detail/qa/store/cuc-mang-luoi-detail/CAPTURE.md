# CAPTURE — cuc-mang-luoi-detail (store pack)

| Field | Value |
|-------|-------|
| feature | `cuc-mang-luoi-detail` |
| method | e2e runtime · yarn e2e-qa-mobile |
| taskId | `task_13698443` |
| writtenAt | `2026-11-18T17:48:49.000Z` |
| verdict | **FAIL** |
| capture | **skip** (CLI FAIL · worker default) |

## Scenario / Expect / Actual

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | BFF reachable | :5202 health | 200 | **PASS** | — |
| A11-LAUNCH | Launch iPhone | App opens | simctl launch FAIL `org.linmsoft.rmms` (installed `com.drvn.rmms.store`) | **FAIL** | — |
| A9-LOGIN | Login demo | Home | not reached | **FAIL** | — |
| A3-CORE | `#sc-cuc-mang-luoi-detail` iPhone 6.9" | Core sheet UX | not reached | **FAIL** · GAP-QA-STORE-01 | — |
| P6-CORE | `#sc-cuc-mang-luoi-detail` Pixel 2 1080×1920 | Core sheet UX | not reached | **FAIL** · GAP-QA-STORE-03 | — |
| P6-CORE-2 | Second fold Android | Non-dup / non-blank | not reached | **FAIL** | — |

## Store slots

| Slot | px target | File | Status |
|------|-----------|------|--------|
| A11 | 6.9" | — | missing |
| A9 | 6.9" | — | missing |
| A3 | 6.9" | — | missing |
| P6 | 1080×1920 | — | missing |
| P6-2 | 1080×1920 | — | missing |
| A4 | iPad | — | **DEFER** Phase 1 |

## Notes

- PNG dir `qa/screens/` empty after 1× CLI.
- Re-run capture only from board **Pending capture** after queue drains · **cấm** CLI lần 2 trong task này.
- next = `qa_fail_rollback`
