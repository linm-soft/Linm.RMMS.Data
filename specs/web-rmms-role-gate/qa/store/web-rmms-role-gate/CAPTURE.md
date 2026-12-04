# Capture — web-rmms-role-gate

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App gọi BFF khi mở web-rmms-role-gate | BFF listen; dữ liệu thật — không mock in-app | Chưa mô tả actual — QA Read PNG vs prototype | **PASS** | — |
| MAESTRO-IOS | Luồng tự động iPhone tới web-rmms-role-gate | Mọi bước tap/assert tới màn tính năng | Luồng iPhone dừng trước màn tính năng — cán bộ chưa vào được việc | **FAIL** | — |
| MAESTRO-AND | Luồng tự động Android tới web-rmms-role-gate | Mọi bước tap/assert tới màn tính năng | Luồng Android dừng — chưa thấy màn tính năng (thường sc-home / màn đen) | **FAIL** | — |
| A11-LAUNCH | Cán bộ mở app trên iPhone | Thấy màn khách/home, title đọc được, không màn đen | PNG có nội dung, đúng px store — chưa = khớp design (QA Read) | **PASS** | ![A11-LAUNCH](A11-LAUNCH.png) |
| A9-LOGIN | Cán bộ đăng nhập | Form tiếng Việt, vào được Trang chủ | PNG có nội dung, đúng px store — chưa = khớp design (QA Read) | **PASS** | ![A9-LOGIN](A9-LOGIN.png) |
| A3-CORE | Cán bộ vào màn web-rmms-role-gate trên iPhone | Title và việc chính khớp prototype; làm được việc như người dùng cuối | Không có ảnh màn này từ luồng vừa chạy — cấm dùng shot simctl rác | **FAIL** | — |
| P6-CORE | Cán bộ vào màn web-rmms-role-gate trên Android | Title và việc chính khớp prototype; làm được việc như người dùng cuối | Không có ảnh màn này từ luồng vừa chạy — cấm dùng adb rác / màn đen | **FAIL** | — |
| P6-CORE-2 | Cán bộ xem phần còn lại của màn web-rmms-role-gate trên Android | Fold tiếp theo cùng việc, không màn đen | Không có ảnh màn này từ luồng vừa chạy — cấm dùng adb rác / màn đen | **FAIL** | — |

iOS device: iPhone 17 Pro Max
iPad device: DEFER Phase 1
method: e2e runtime · yarn e2e-qa-mobile · Maestro ON

CLI PASS = Maestro + PNG không đen + px + không trùng ảnh. Visual = `/review-align-ux-ios-android` Read CORE vs demo.

Listing official → `/store-image-capture` confirm file live (cấm AI vẽ).
