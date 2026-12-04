# Capture — toi-thiet-bi

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App gọi BFF khi mở toi-thiet-bi | BFF listen; dữ liệu thật | :5202 listen · store A10/P11 | **PASS** | — |
| A11-LAUNCH | Cán bộ mở app trên iPhone | Màn khách/home, không đen | simctl launch FAIL · org.linmsoft.rmms · FBS code=4 | **FAIL** | — |
| A9-LOGIN | Cán bộ đăng nhập | Form VN · vào Trang chủ | Not run | **FAIL** | — |
| A3-CORE | Cán bộ vào màn toi-thiet-bi iPhone | Title + việc chính khớp prototype | Not run · no PNG | **FAIL** | — |
| P6-CORE | Cán bộ vào màn toi-thiet-bi Android | Title + việc chính khớp prototype | Not run | **FAIL** | — |
| P6-CORE-2 | Fold còn lại Android | Fold tiếp · không đen | Not run | **FAIL** | — |

iOS device: iPhone 17 Pro Max (Booted)  
iPad device: DEFER Phase 1  
method: e2e runtime · yarn e2e-qa-mobile ×1 · Maestro ON  
visual: **SKIP** — no A3/P6 PNG · DES-MOB-DEVICES N/A  
CLI error: `simctl launch FAIL: Simulator device failed to launch org.linmsoft.rmms` (FBSOpenApplicationServiceErrorDomain code=4)

Listing official → incomplete · **cấm** AI vẽ PNG · re-run chỉ từ Pending capture.
