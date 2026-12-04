# QA — Scenarios — toi-ly-trinh

> Status: **fail** · 2026-11-19T08:06:31.000Z · task `task_f4ea993d`  
> method: `e2e runtime · yarn e2e-qa-mobile` ×1 · phase1_iphone · Maestro ON  
> visual: **SKIP** — no CORE PNG (simctl launch FAIL trước A11) · `/review-align-ux-ios-android` N/A  
> CLI: `ok=false` · **cấm** re-run Maestro/xcodebuild/assemble (GAP-QA-E2E ×1)

| | |
|--|--|
| Feature | `toi-ly-trinh` |
| Title | [Mobile] Lý trình của tôi |
| Role | `qa` |
| Device AC | AC-TLT-01..12 · GET auth/profile · CTA sibling toast · dual |
| Store | A11 · A10 · A9 · A3 · P6 · P6-2 |

## Device AC — Scenario / Expect / Actual

| # | Scenario | Expect | Actual | Result |
|---|----------|--------|--------|--------|
| 1 | Cán bộ mở app (guest) | Hub Khách · CTA Đăng nhập | simctl launch `org.linmsoft.rmms` FAIL · FBSOpenApplicationServiceErrorDomain code=4 | **FAIL** |
| 2 | Đăng nhập demo | Form VN · vào Trang chủ | Not run (blocked by A11) | **FAIL** |
| 3 | Vào `/toi/ly-trinh` → Lý trình của tôi | Title · segment · history · CTA | Not run | **FAIL** |
| 4 | Android fold MeChainage | Cards + CTA · 1080×1920 | Not run | **FAIL** |
| 5 | Real BFF | GET auth/profile live | A10-BFF :5202 listen **PASS** · app launch FAIL | **PARTIAL** |
| 6 | Align live vs demo | DES-MOB-CHAINAGE khớp prototype | No PNG · visual SKIP | **FAIL** |

## Notes

- yarn e2e-qa-mobile **×1** · A10-BFF PASS · error: `simctl launch FAIL` Simulator failed to launch `org.linmsoft.rmms` (FBSOpenApplicationServiceErrorDomain code=4).
- **Cấm** re-run CLI / Maestro / xcodebuild / assemble trong task này.
- Worker: skip capture (default) · enqueue review code · re-run capture ở Pending capture khi queue xong.
- BFF :5202 · API :5101 healthy tại lúc chạy · iPhone 17 Pro Max Booted · Pixel_2 emulator-5554.
- OUT: POST route-confirm · invent ly-trinh · GIS · filter · export · CRUD · DEP-XNT sibling draft.

## E2E screenshots

Viewer: `/api/qldb/artifact?id=&rel=qa/scenarios.md` rewrite `screens/{caseId}.png`.

CLI **PASS** = Maestro + PNG không đen + store px + ảnh không trùng case khác. Visual = Read CORE vs prototype.

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App gọi BFF khi mở toi-ly-trinh | BFF listen; dữ liệu thật | :5202 listen · store A10/P11 | **PASS** | — |
| A11-LAUNCH | Cán bộ mở app trên iPhone | Màn khách/home, không đen | simctl launch FAIL · no PNG | **FAIL** | — |
| A9-LOGIN | Cán bộ đăng nhập | Form VN · vào Trang chủ | Not run | **FAIL** | — |
| A3-CORE | Cán bộ vào màn toi-ly-trinh iPhone | Title + cards khớp prototype | Not run · visual N/A | **FAIL** | — |
| P6-CORE | Cán bộ vào màn toi-ly-trinh Android | Title + cards khớp prototype | Not run | **FAIL** | — |
| P6-CORE-2 | Fold còn lại Android | Fold tiếp · không đen | Not run | **FAIL** | — |

## Verdict

**FAIL** · e2eQa ×1 · capture incomplete · DoR QA **không PASS** · **không** mark queue completed · next: Pending capture / review code (worker skip capture).
