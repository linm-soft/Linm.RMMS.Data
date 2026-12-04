# QA — Scenarios — xac-nhan-tuyen

> Status: **fail** · 2026-11-19T16:53:03.000Z · task `task_7fe2ec93`  
> method: `e2e runtime · yarn e2e-qa-mobile` ×1 · phase1_iphone · Maestro ON  
> visual: **SKIP** — no CORE PNG (simctl launch FAIL trước A11) · `/review-align-ux-ios-android` N/A  
> CLI: `ok=false` · **cấm** re-run Maestro/xcodebuild/assemble (GAP-QA-E2E ×1)

| | |
|--|--|
| Feature | `xac-nhan-tuyen` |
| Title | [Mobile] Xác nhận tuyến |
| Role | `qa` |
| Device AC | AC-XNT-01..12 · POST route-confirm · GET profile · search · dual |
| Store | A11 · A10 · A9 · A3 · P6 · P6-2 |

## Device AC — Scenario / Expect / Actual

| # | Scenario | Expect | Actual | Result |
|---|----------|--------|--------|--------|
| 1 | Cán bộ mở app (guest) | Hub Khách · CTA Đăng nhập | simctl launch `org.linmsoft.rmms` FAIL · FBSOpenApplicationServiceErrorDomain code=4 · installed=`com.drvn.rmms.store` | **FAIL** |
| 2 | Đăng nhập demo | Form VN · vào Trang chủ / needsRouteConfirm | Not run (blocked by A11) | **FAIL** |
| 3 | Vào `/xac-nhan-tuyen` → ROUTE-CONFIRM | Title · manager · rows · save | Not run | **FAIL** |
| 4 | Android fold ROUTE-CONFIRM | Form + CTA · 1080×1920 | Not run (no emulator boot; blocked) | **FAIL** |
| 5 | Real BFF | GET profile / POST route-confirm live | A10-BFF :5202 listen **PASS** · app launch FAIL | **PARTIAL** |
| 6 | Align live vs demo | DES-MOB-ROUTE-CONFIRM khớp prototype | No PNG · visual SKIP | **FAIL** |

## Notes

- yarn e2e-qa-mobile **×1** · A10-BFF PASS · error: `simctl launch FAIL` Simulator failed to launch `org.linmsoft.rmms` (FBSOpenApplicationServiceErrorDomain code=4). Sim has `com.drvn.rmms.store` installed.
- **Cấm** re-run CLI / Maestro / xcodebuild / assemble trong task này.
- Worker: skip capture (default) · enqueue review code · re-run capture ở Pending capture khi queue xong.
- BFF :5202 · API :5101 healthy · iPhone 17 Pro Max Booted · Android emulator **not attached** (adb empty).
- OUT: invent xac-nhan-tuyen · ERP.* · filter · export · typed CRUD · GIS · mfeStdUrl.

## E2E screenshots

Viewer: `/api/qldb/artifact?id=&rel=qa/scenarios.md` rewrite `screens/{caseId}.png`.

CLI **PASS** = Maestro + PNG không đen + store px + ảnh không trùng case khác. Visual = Read CORE vs prototype.

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App gọi BFF khi mở xac-nhan-tuyen | BFF listen; dữ liệu thật | :5202 listen · store A10/P11 | **PASS** | — |
| A11-LAUNCH | Cán bộ mở app trên iPhone | Màn khách/home, không đen | simctl launch FAIL · no PNG | **FAIL** | — |
| A9-LOGIN | Cán bộ đăng nhập | Form VN · vào Trang chủ | Not run | **FAIL** | — |
| A3-CORE | Cán bộ vào màn xac-nhan-tuyen iPhone | Title + form khớp DES-MOB-ROUTE-CONFIRM | Not run · visual N/A | **FAIL** | — |
| P6-CORE | Cán bộ vào màn xac-nhan-tuyen Android | Title + form khớp prototype | Not run | **FAIL** | — |
| P6-CORE-2 | Fold còn lại Android | Fold tiếp · không đen | Not run | **FAIL** | — |

## Verdict

**FAIL** · e2eQa ×1 · capture incomplete · DoR QA **không PASS** · **không** mark queue completed · next: Pending capture / review code (worker skip capture).
