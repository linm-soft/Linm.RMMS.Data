# Capture — van-de-checklist

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App gọi BFF khi mở van-de-checklist | BFF listen; dữ liệu thật | :5202 listen · store A10/P11 | **PASS** | — |
| A11-LAUNCH | Cán bộ mở app trên iPhone | Màn khách/home, không đen | simctl launch FAIL · org.linmsoft.rmms · FBS code=4 · installed=com.drvn.rmms.store | **FAIL** | — |
| A9-LOGIN | Cán bộ đăng nhập | Form VN · vào Trang chủ | Not run | **FAIL** | — |
| A3-CORE | Cán bộ vào `#incCfgPage` iPhone | Title/zones khớp prototype DES-MOB-INC-CFG | Not run · no PNG | **FAIL** | — |
| P6-CORE | Cán bộ vào sheet Android | Title/zones khớp prototype | Not run · early-stop · adb empty | **FAIL** | — |
| P6-CORE-2 | Fold còn lại Android | Fold tiếp · không đen | Not run | **FAIL** | — |

iOS device: iPhone 17 Pro Max (Booted · UDID `518BFF77-0941-448B-8D37-67678F4506C7`)  
Android device: none (adb empty · CLI abort trước P6)  
iPad device: DEFER Phase 1  
method: e2e runtime · yarn e2e-qa-mobile ×1 · Maestro ON  
visual: **SKIP** — no A3/P6 PNG · DES-MOB-INC-CFG N/A · **GAP-MOB-E2E-VIS-01**  
CLI error: `simctl launch FAIL: Simulator device failed to launch org.linmsoft.rmms` (FBSOpenApplicationServiceErrorDomain code=4) · **GAP-QA-E2E-MOB-02**  
store_capture: **skip** · qa_fail_rollback → Pending capture  

Listing official → incomplete · **cấm** AI vẽ PNG · re-run chỉ từ Pending capture.
