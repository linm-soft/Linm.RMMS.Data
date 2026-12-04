# QA bugs — cuc-thien-tai

| GAP | Severity | Summary | Evidence |
|-----|----------|---------|----------|
| GAP-QA-E2E-MOB-01 | block | simctl launch FAIL `org.linmsoft.rmms` (FBSOpenApplicationServiceErrorDomain code=4); installed bundle `com.drvn.rmms.store` | yarn e2e-qa-mobile ×1 · A11-LAUNCH |
| GAP-MOB-E2E-VIS-01 | block | thiếu CORE PNG → không align visual vs demo | `qa/screens/` empty |

## Notes

- A10-BFF **PASS** · cases sau launch không chạy · PNG missing.
- Visual align / store pack incomplete · **cấm** PASS · store_capture=skip.
- Android adb empty pre-run (secondary; primary abort = A11 bundle).
- Re-QA Pending capture: thêm `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store`.
