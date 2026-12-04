# QA — Scenarios — toi

> Status: **pass** · 2026-11-15T04:05:00.000Z · task `task_ba128c67`  
> method: `e2e runtime · yarn e2e-qa-mobile` · phase1_iphone · Maestro ON  
> visual: `/review-align-ux-ios-android` Read A3-CORE + P6-CORE vs prototype DES-MOB-ME

| | |
|--|--|
| Feature | `toi` |
| Title | [Mobile] Tôi (Me hub) |
| Role | `qa` |
| Device AC | offline hub open · signal Tốt · type ≥13/≥16 · login seed `linm-soft` |
| Store | A11 · A10 · A9 · A3 · P6 · P6-2 |

## Device AC — Scenario / Expect / Actual

| # | Scenario | Expect | Actual | Result |
|---|----------|--------|--------|--------|
| 1 | Cán bộ mở app (guest) | Hub Khách · CTA Đăng nhập | A11: Khách · FAQ · Đăng nhập · 1320×2868 | **PASS** |
| 2 | Đăng nhập demo | Form VN · vào Trang chủ | A9: form + `linm-soft` · login BFF OK · sc-home | **PASS** |
| 3 | Vào tab Tôi /toi | Title Tôi · profile API · rows hub | A3: Tôi · Linm Soft Admin · RMMS+Tốt · views · Hàng đợi · sibling rows · tab Tôi | **PASS** |
| 4 | Android fold Me | List + Đăng xuất · 1080×1920 | P6/P6-2: sections + Đăng xuất đỏ · tab Tôi | **PASS** |
| 5 | Real BFF | GET auth/profile live · không mock | Profile name từ Auth seed · BFF :5202 listen | **PASS** |
| 6 | Align live vs demo | Zone DES-MOB-ME khớp prototype | Title/profile/orgSignal/rows/logout/tabs khớp · Must 0 | **PASS** |

## Notes

- Docker image NuGet PAT thiếu `read:packages` download → host `dotnet run` Auth:5003 · API:5101 · BFF:5202 (`--skip-start`).
- Debug iOS `BFF_BASE=http://127.0.0.1:5202` · Android `bff.base=http://10.0.2.2:5202` cho e2e local.
- Maestro iOS 26: `btn-home-login` id thường thiếu → flow tap text `Đăng nhập` (`qa/e2e/ios.yaml`).
- Debt kit: signal grade Mất mạng (document only · không block).

## E2E screenshots

Viewer: `/api/qldb/artifact?id=&rel=qa/scenarios.md` rewrite `screens/{caseId}.png`.

CLI **PASS** = Maestro + PNG không đen + store px + ảnh không trùng case khác. Visual = Read CORE vs prototype.

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App gọi BFF khi mở toi | BFF listen; dữ liệu thật | :5202 listen · login+profile live | **PASS** | — |
| A11-LAUNCH | Cán bộ mở app trên iPhone | Màn khách/home, không đen | Khách · CTA Đăng nhập · 1320×2868 | **PASS** | ![A11-LAUNCH](screens/A11-LAUNCH.png) |
| A9-LOGIN | Cán bộ đăng nhập | Form VN · vào Trang chủ | Form filled `linm-soft` · Đăng nhập | **PASS** | ![A9-LOGIN](screens/A9-LOGIN.png) |
| A3-CORE | Cán bộ vào màn toi iPhone | Title + việc chính khớp prototype | Tôi · Linm Soft Admin · views · rows · tab Tôi · Aligned | **PASS** | ![A3-CORE](screens/A3-CORE.png) |
| P6-CORE | Cán bộ vào màn toi Android | Title + việc chính khớp prototype | Fold Me · rows · 1080×1920 · Aligned | **PASS** | ![P6-CORE](screens/P6-CORE.png) |
| P6-CORE-2 | Fold còn lại Android | Fold tiếp · không đen | Đăng xuất + tabs · hash ≠ P6-CORE | **PASS** | ![P6-CORE-2](screens/P6-CORE-2.png) |
