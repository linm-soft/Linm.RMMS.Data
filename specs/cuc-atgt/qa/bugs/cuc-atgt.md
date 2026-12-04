# QA bugs — cuc-atgt

| GAP | Severity | Summary | Evidence |
|-----|----------|---------|----------|
| GAP-QA-E2E-MOB-02 | block | Không có emulator adb · CLI abort sau A10-BFF | yarn e2e-qa-mobile ×1 · `adb devices` empty |
| GAP-MOB-E2E-VIS-01 | block | thiếu CORE PNG → không align visual vs demo | `qa/screens/` empty |

## Notes

- A10-BFF **PASS** · cases sau không chạy · PNG missing.
- Visual align / store pack incomplete · **cấm** PASS · store_capture=skip.
- iOS sim Booted · bundle flags `com.drvn.rmms.store` (không GAP-QA-E2E-MOB-01).
- Re-QA Pending capture: boot Android emulator rồi chạy lại cases; giữ `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store`.
