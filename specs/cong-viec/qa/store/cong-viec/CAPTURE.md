# CAPTURE — cong-viec

feature: `cong-viec`  
method: `e2e runtime · yarn e2e-qa-mobile`  
verdict: **FAIL**  
writtenAt: `2026-11-19T22:01:28.000Z`  
taskId: `task_6fd3c195`  
cliOnce: yes  
store_capture: skip

## E2E screenshots

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A11-LAUNCH | Cán bộ mở app trên iPhone | Guest home / login entry | Không chạy — CLI abort adb empty | **FAIL** | — |
| A10-BFF | App gọi BFF | BFF :5202 listen | A10/P11 store · listen | **PASS** | — |
| A9-LOGIN | Cán bộ đăng nhập | Form VN → Trang chủ | Không chạy | **FAIL** | — |
| A3-CORE | List GV-W iPhone | Title + orgBand + cards Live | Không harvest | **FAIL** | — |
| P6-CORE | List Android | Title + cards Live | Không harvest | **FAIL** | — |
| P6-CORE-2 | Fold Android | Fold khác / không đen | Không harvest | **FAIL** | — |

## Notes

- error: `Không có emulator adb · GAP-QA-E2E-MOB-02`
- bundle/package used: `com.drvn.rmms.store` · sim Booted iPhone 17 Pro Max
- screensDir empty · next=`qa_fail_rollback` · Pending capture sau queue
- gaps: GAP-QA-E2E-MOB-02 · GAP-QA-STORE-01 · GAP-MOB-E2E-VIS-01
- Android: adb empty @ CLI (Pixel_2 emulator process exited before boot)
