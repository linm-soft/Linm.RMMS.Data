# QA — Scenarios — trang-chu

> Status: **draft** · auto-created 2026-11-18T12:20:44.104Z · task `task_7b727a51`  
> Agent điền nội dung. **Cấm** xóa file này.

| | |
|--|--|
| Feature | `trang-chu` |
| Title | [Mobile] trang-chu |
| Role | `qa` |

## Notes

-

## E2E screenshots

Viewer: `/api/qldb/artifact?id=&rel=qa/scenarios.md` rewrite `screens/{caseId}.png`.

CLI **PASS** = Maestro + PNG không đen + store px + ảnh không trùng case khác. **Không** = khớp design. QA **Read** CORE vs prototype · title · tính năng · việc cán bộ làm được (`/review-align-ux-ios-android` · `enduser-mismatch.md`). Ảnh đen → **GAP-MOB-E2E-BLANK-01**. Ảnh trùng → **GAP-MOB-E2E-DUP-01**. Bỏ vision → **GAP-MOB-E2E-VIS-01**.

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App gọi BFF khi mở trang-chu | BFF listen; dữ liệu thật — không mock in-app | Chưa mô tả actual — QA Read PNG vs prototype | **PASS** | — |
| MAESTRO-IOS | Luồng tự động iPhone tới trang-chu | Mọi bước tap/assert tới màn tính năng | Luồng iPhone dừng trước màn tính năng — cán bộ chưa vào được việc | **FAIL** | — |
| MAESTRO-AND | Luồng tự động Android tới trang-chu | Mọi bước tap/assert tới màn tính năng | Luồng Android dừng — chưa thấy màn tính năng (thường sc-home / màn đen) | **FAIL** | — |
| A11-LAUNCH | Cán bộ mở app trên iPhone | Thấy màn khách/home, title đọc được, không màn đen | PNG có nội dung, đúng px store — chưa = khớp design (QA Read) | **PASS** | ![A11-LAUNCH](screens/A11-LAUNCH.png) |
| A9-LOGIN | Cán bộ đăng nhập | Form tiếng Việt, vào được Trang chủ | PNG có nội dung, đúng px store — chưa = khớp design (QA Read) | **PASS** | ![A9-LOGIN](screens/A9-LOGIN.png) |
| A3-CORE | Cán bộ vào màn trang-chu trên iPhone | Title và việc chính khớp prototype; làm được việc như người dùng cuối | Không có ảnh màn này từ luồng vừa chạy — cấm dùng shot simctl rác | **FAIL** | — |
| P6-CORE | Cán bộ vào màn trang-chu trên Android | Title và việc chính khớp prototype; làm được việc như người dùng cuối | Không có ảnh màn này từ luồng vừa chạy — cấm dùng adb rác / màn đen | **FAIL** | — |
| P6-CORE-2 | Cán bộ xem phần còn lại của màn trang-chu trên Android | Fold tiếp theo cùng việc, không màn đen | Không có ảnh màn này từ luồng vừa chạy — cấm dùng adb rác / màn đen | **FAIL** | — |

