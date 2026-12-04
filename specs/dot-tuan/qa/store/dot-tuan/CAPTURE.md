# Capture — dot-tuan

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App gọi BFF khi mở dot-tuan | BFF listen; dữ liệu thật | :5202 listen · store A10/P11 | **PASS** | — |
| A11-LAUNCH | Cán bộ mở app trên iPhone | Màn khách/home, không đen | simctl launch FAIL · org.linmsoft.rmms · FBS code=4 · installed=com.drvn.rmms.store | **FAIL** | — |
| A9-LOGIN | Cán bộ đăng nhập | Form VN · vào Trang chủ | Not run | **FAIL** | — |
| A3-CORE | Cán bộ vào `#sc-dot-tuan` iPhone | Title Kết ca · card RO · CTA khớp DES-MOB-DT-HUB | Not run · no PNG | **FAIL** | — |
| P6-CORE | Cán bộ vào `#sc-dot-tuan` Android | Title + card + CTA khớp prototype | Not run | **FAIL** | — |
| P6-CORE-2 | Fold còn lại Android | Fold tiếp · không đen | Not run | **FAIL** | — |

iOS device: iPhone 17 Pro Max (Booted)  
Android device: (none attached · `adb devices` empty)  
iPad device: DEFER Phase 1  
method: e2e runtime · yarn e2e-qa-mobile ×1 · Maestro ON  
visual: **SKIP** — no A3/P6 PNG · DES-MOB-DT-HUB N/A  
CLI error: `simctl launch FAIL: Simulator device failed to launch org.linmsoft.rmms` (FBSOpenApplicationServiceErrorDomain code=4)

Listing official → incomplete · **cấm** AI vẽ PNG · re-run chỉ từ Pending capture.
