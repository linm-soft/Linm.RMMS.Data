# Capture — toi-gop-y

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App gọi BFF khi mở toi-gop-y | BFF listen; dữ liệu thật | :5202 listen · store A10/P11 | **PASS** | — |
| A11-LAUNCH | Cán bộ mở app trên iPhone | Màn khách/home, không đen | Not run · GAP-QA-E2E-MOB-02 (no emulator adb) | **FAIL** | — |
| A9-LOGIN | Cán bộ đăng nhập | Form VN · vào Trang chủ | Not run | **FAIL** | — |
| A3-CORE | Cán bộ vào màn toi-gop-y iPhone | Title và việc chính khớp prototype DES-MOB-FEEDBACK-LIST | Not run · no PNG | **FAIL** | — |
| P6-CORE | Cán bộ vào màn toi-gop-y Android | Title và việc chính khớp prototype | Not run | **FAIL** | — |
| P6-CORE-2 | Fold còn lại Android | Fold tiếp · không đen | Not run | **FAIL** | — |

iOS device: iPhone 17 Pro Max (Booted)  
Android device: Pixel_2 (boot trước CLI · adb mất khi check)  
iPad device: DEFER Phase 1  
method: e2e runtime · yarn e2e-qa-mobile ×1 · Maestro ON  
visual: **SKIP** — no A3/P6 PNG · DES-MOB-FEEDBACK-LIST N/A  
CLI error: `Không có emulator adb · GAP-QA-E2E-MOB-02`  
bundle/package: `com.drvn.rmms.store`

Listing official → incomplete · **cấm** AI vẽ PNG · re-run chỉ từ Pending capture.
