# CAPTURE — tuan-duong

feature: `tuan-duong`  
method: `e2e runtime · yarn e2e-qa-mobile`  
verdict: **FAIL**  
writtenAt: `2026-11-19T21:02:11.000Z`  
taskId: `task_19ab5d2c`  
cliOnce: yes  
store_capture: skip

## E2E screenshots

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A11-LAUNCH | Cán bộ mở app trên iPhone | Guest home / login entry | Không chạy — simctl launch FAIL | **FAIL** | — |
| A10-BFF | App gọi BFF | BFF :5202 listen | A10/P11 store · listen | **PASS** | — |
| A9-LOGIN | Cán bộ đăng nhập | Form VN → Trang chủ | Không chạy | **FAIL** | — |
| A3-CORE | Hub `#sc-tuan-duong` iPhone | Title + Hero + KPI Live | Không harvest | **FAIL** | — |
| P6-CORE | Hub Android | Title + Hero Live | Không harvest | **FAIL** | — |
| P6-CORE-2 | Fold Android | Fold khác / không đen | Không harvest | **FAIL** | — |

## Notes

- error: `simctl launch FAIL: … org.linmsoft.rmms … FBSOpenApplicationServiceErrorDomain code=4`
- installed sim: `com.drvn.rmms.store`
- screensDir empty · next=`qa_fail_rollback` · Pending capture sau queue
- gaps: GAP-QA-E2E-MOB-02 · GAP-QA-STORE-01 · GAP-MOB-E2E-VIS-01
- Android: adb empty @ CLI (emulator not attached)
