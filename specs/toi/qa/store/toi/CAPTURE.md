# Capture — toi

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App gọi BFF khi mở toi | BFF listen; dữ liệu thật | :5202 listen · profile live | **PASS** | — |
| A11-LAUNCH | Cán bộ mở app trên iPhone | Màn khách/home, không đen | Khách · CTA Đăng nhập · 1320×2868 | **PASS** | ![A11-LAUNCH](A11-LAUNCH.png) |
| A9-LOGIN | Cán bộ đăng nhập | Form VN · vào Trang chủ | Form `linm-soft` · Đăng nhập | **PASS** | ![A9-LOGIN](A9-LOGIN.png) |
| A3-CORE | Cán bộ vào màn toi iPhone | Title + việc chính khớp prototype | Tôi · profile API · views · rows · Aligned | **PASS** | ![A3-CORE](A3-CORE.png) |
| P6-CORE | Cán bộ vào màn toi Android | Title + việc chính khớp prototype | Fold Me · 1080×1920 · Aligned | **PASS** | ![P6-CORE](P6-CORE.png) |
| P6-CORE-2 | Fold còn lại Android | Fold tiếp · không đen | Đăng xuất + tabs | **PASS** | ![P6-CORE-2](P6-CORE-2.png) |

iOS device: iPhone 17 Pro Max  
iPad device: DEFER Phase 1  
method: e2e runtime · yarn e2e-qa-mobile · Maestro ON  
visual: Read A3-CORE + P6-CORE vs prototype DES-MOB-ME → **Aligned** · Must 0

Listing official → `/store-image-capture` confirm file live (cấm AI vẽ).
