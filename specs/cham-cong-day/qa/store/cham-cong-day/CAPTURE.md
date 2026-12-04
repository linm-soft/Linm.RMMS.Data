# CAPTURE — cham-cong-day

feature: `cham-cong-day`  
method: `e2e runtime · yarn e2e-qa-mobile`  
verdict: **FAIL**  
writtenAt: `2026-11-20T02:22:18.000Z`  
taskId: `task_a07d6afb`  
cliOnce: yes  
store_capture: skip

## E2E screenshots

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A11-LAUNCH | Cán bộ mở app trên iPhone | Guest home / login entry | simctl launch FAIL org.linmsoft.rmms | **FAIL** | — |
| A10-BFF | App gọi BFF | BFF :5202 listen | A10/P11 store · listen | **PASS** | — |
| A9-LOGIN | Cán bộ đăng nhập | Form VN → Trang chủ | Không chạy | **FAIL** | — |
| A3-CORE | Day detail iPhone | TopBar + hero + rows Live | Không harvest | **FAIL** | — |
| P6-CORE | Day detail Android | Title + summary + logs Live | Không harvest | **FAIL** | — |
| P6-CORE-2 | Fold Android | Fold khác / không đen | Không harvest | **FAIL** | — |

## Notes

- error: `simctl launch FAIL` · FBSOpenApplicationServiceErrorDomain code=4 · bundle `org.linmsoft.rmms`
- sim Booted iPhone 17 Pro Max · adb emulator-5554 device
- screensDir empty · next=`qa_fail_rollback` · Pending capture sau queue
- gaps: GAP-QA-E2E-MOB-01 · GAP-QA-STORE-01 · GAP-MOB-E2E-VIS-01
- visual: `/review-align-ux-ios-android` SKIP (no A3/P6 CORE PNG)
