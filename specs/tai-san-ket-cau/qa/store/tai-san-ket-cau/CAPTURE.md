# CAPTURE — tai-san-ket-cau

feature: `tai-san-ket-cau`  
method: `e2e runtime · yarn e2e-qa-mobile`  
verdict: **FAIL**  
writtenAt: `2026-11-19T15:29:30.000Z`  
taskId: `task_9fb0cdaf`  
cliOnce: yes

## E2E screenshots

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A11-LAUNCH | Cán bộ mở app trên iPhone | Guest home / login entry | Không chạy — simctl launch FAIL | **FAIL** | — |
| A10-BFF | App gọi BFF | BFF :5202 listen | Health 200 | **PASS** | — |
| A9-LOGIN | Cán bộ đăng nhập | Form VN → Trang chủ | Không chạy | **FAIL** | — |
| A3-CORE | Hub `#sc-tai-san-ket-cau` iPhone | Title + AK-03…06 Live | Không harvest | **FAIL** | — |
| P6-CORE | Hub Android | Title + grid Live | Không harvest | **FAIL** | — |
| P6-CORE-2 | Fold Android | Fold khác / không đen | Không harvest | **FAIL** | — |

## Notes

- error: `simctl launch FAIL: … org.linmsoft.rmms … FBSOpenApplicationServiceErrorDomain code=4`
- screensDir empty · next=`qa_fail_rollback` · Pending capture sau queue
